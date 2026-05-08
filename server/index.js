import dotenv from 'dotenv';
dotenv.config({ path: '../.env', override: true });
import express from "express";
import cors from "cors";
import nodemailer from "nodemailer";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import multer from "multer";
import path from "path";
import fs from "fs";
import { fileURLToPath } from 'url';
import { query } from "./db.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

// --- STATIC FILES FOR UPLOADS ---
const uploadDir = path.join(__dirname, 'public/uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}
app.use('/uploads', express.static(uploadDir));

// --- MULTER CONFIG ---
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir)
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    cb(null, uniqueSuffix + path.extname(file.originalname))
  }
});
const upload = multer({ storage: storage });

app.post('/api/upload', upload.single('image'), (req, res) => {
  if (!req.file) {
    console.error("❌ UPLOAD FAILED: No file in request");
    return res.status(400).json({ error: "No file uploaded" });
  }
  
  const fileUrl = `/uploads/${req.file.filename}`;
  console.log(`📸 UPLOAD SUCCESS: ${req.file.filename} -> ${fileUrl}`);
  res.json({ url: fileUrl });
});

const JWT_SECRET = process.env.JWT_SECRET || "fallback-secret-key-change-in-production";

app.get("/api/health", (req, res) => res.json({ ok: true }));

import { expressjwt } from "express-jwt";
import jwksClient from "jwks-rsa";

// --- NEON AUTH MIDDLEWARE --- //
const verifyToken = expressjwt({
  secret: jwksClient.expressJwtSecret({
    cache: true,
    rateLimit: true,
    jwksRequestsPerMinute: 5,
    jwksUri: process.env.NEON_JWKS_URL
  }),
  audience: "authenticated",
  issuer: process.env.NEON_AUTH_URL,
  algorithms: ["RS256"]
});

// Since Better Auth might not use audience/issuer exactly like standard OAuth, 
// a more permissive middleware just checking signature can be better if it fails:
const verifyNeonJWT = async (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "No token provided" });

  try {
    const client = jwksClient({ jwksUri: process.env.NEON_JWKS_URL });
    const decodedHeader = jwt.decode(token, { complete: true });
    if (!decodedHeader) throw new Error("Invalid token format");

    const key = await client.getSigningKey(decodedHeader.header.kid);
    const signingKey = key.getPublicKey();

    const decoded = jwt.verify(token, signingKey);
    req.user = decoded; // Contains id/sub from Neon Auth
    next();
  } catch (err) {
    res.status(401).json({ error: "Invalid token" });
  }
};

// --- AUTHENTICATION API --- //
// Registration & Login are now handled purely by better-auth client on the frontend

app.get("/api/auth/me", verifyNeonJWT, async (req, res) => {
  try {
    // Neon Auth typically uses 'sub' or 'id' for the user identifier
    const userId = req.user.sub || req.user.id;
    const isAdminEmail = (req.user.email === 'solnixmithul@gmail.com');

    // We fetch our custom profile details from public.users if they exist
    const userResult = await query("SELECT id, email, first_name, last_name, phone_number, address, zip, role FROM users WHERE id = $1", [userId]);

    if (userResult.rows.length === 0) {
      // If user is not yet in our public.users table, they are brand new from Neon Auth
      // We can dynamically add them to our DB or just return their basic auth info
      return res.json({ user: { id: userId, email: req.user.email, role: isAdminEmail ? 'admin' : 'user' } });
    }

    const dbUser = userResult.rows[0];
    if (isAdminEmail) dbUser.role = 'admin'; // Override to guarantee admin access
    res.json({ user: dbUser });
  } catch (err) {
    res.status(500).json({ error: "Database error" });
  }
});

app.get("/api/users/role", async (req, res) => {
  const { email } = req.query;
  if (!email) return res.status(400).json({ error: "Email is required" });
  
  if (email === 'solnixmithul@gmail.com') {
    return res.json({ role: 'admin' });
  }

  try {
    const { rows } = await query("SELECT role FROM users WHERE email=$1", [email]);
    if (rows.length > 0) res.json({ role: rows[0].role });
    else res.json({ role: 'user' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put("/api/auth/profile", verifyNeonJWT, async (req, res) => {
  const userId = req.user.sub || req.user.id;
  const { first_name, last_name, phone_number, address, zip } = req.body;

  try {
    const text = "UPDATE users SET first_name=$1, last_name=$2, phone_number=$3, address=$4, zip=$5 WHERE id=$6 RETURNING id, email, first_name, last_name, phone_number, address, zip, role";
    const values = [first_name, last_name, phone_number, address, zip, userId];
    const { rows } = await query(text, values);

    if (rows.length === 0) {
      // User doesn't exist in our table yet
      const insertText = "INSERT INTO users (id, email, first_name, last_name, phone_number, address, zip) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id, email, first_name, last_name, phone_number, address, zip, role";
      const insertValues = [userId, req.user.email, first_name, last_name, phone_number, address, zip];
      const insertResult = await query(insertText, insertValues);
      return res.json({ user: insertResult.rows[0] });
    }

    res.json({ user: rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --- PRODUCTS API ---
app.get("/api/products", async (req, res) => {
  try {
    const { rows } = await query("SELECT * FROM products ORDER BY id DESC");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/products", async (req, res) => {
  const { title, dsc, price, category, img, discount } = req.body;
  if (!title || !price) return res.status(400).json({ error: "Title and Price required" });

  try {
    const text = "INSERT INTO products (title, dsc, price, category, img, discount) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *";
    const values = [title, dsc, price || 0, category, img, discount || 0];
    const { rows } = await query(text, values);
    res.status(201).json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put("/api/products/:id", async (req, res) => {
  const id = Number(req.params.id);
  const { title, dsc, price, category, img, discount } = req.body;
  try {
    const text = "UPDATE products SET title=$1, dsc=$2, price=$3, category=$4, img=$5, discount=$6 WHERE id=$7 RETURNING *";
    const values = [title, dsc, price || 0, category, img, discount || 0, id];
    const { rows } = await query(text, values);
    res.json(rows[0] || null);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete("/api/products/:id", async (req, res) => {
  try {
    const { rows } = await query("DELETE FROM products WHERE id=$1 RETURNING *", [Number(req.params.id)]);
    res.json(rows[0] || null);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// --- TRAINERS API ---
app.get("/api/trainers", async (req, res) => {
  try {
    const { rows } = await query("SELECT * FROM trainers ORDER BY id DESC");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/trainers", async (req, res) => {
  const { name, role, price, phone, email, description, img } = req.body;
  if (!name || !role) return res.status(400).json({ error: "Name and Role are required" });

  try {
    const text = "INSERT INTO trainers (name, role, price, phone, email, description, img) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *";
    const values = [name, role, price, phone, email, description, img];
    const { rows } = await query(text, values);
    res.status(201).json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put("/api/trainers/:id", async (req, res) => {
  const id = Number(req.params.id);
  const { name, role, price, phone, email, description, img } = req.body;
  try {
    const text = "UPDATE trainers SET name=$1, role=$2, price=$3, phone=$4, email=$5, description=$6, img=$7 WHERE id=$8 RETURNING *";
    const values = [name, role, price, phone, email, description, img, id];
    const { rows } = await query(text, values);
    res.json(rows[0] || null);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete("/api/trainers/:id", async (req, res) => {
  try {
    const { rows } = await query("DELETE FROM trainers WHERE id=$1 RETURNING *", [Number(req.params.id)]);
    res.json(rows[0] || null);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/trainers/:id", async (req, res) => {
  try {
    const { rows } = await query("SELECT * FROM trainers WHERE id=$1", [Number(req.params.id)]);
    if (rows.length === 0) return res.status(404).json({ error: "Not found" });
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// --- OFFERINGS API (Services & Treatments) ---
app.get("/api/offerings", async (req, res) => {
  const { category } = req.query;
  try {
    let text = "SELECT * FROM offerings ORDER BY id DESC";
    let values = [];
    if (category) {
      text = "SELECT * FROM offerings WHERE category=$1 ORDER BY id DESC";
      values = [category];
    }
    const { rows } = await query(text, values);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/offerings", async (req, res) => {
  const { title, dsc, long_dsc, price, discount, category, img } = req.body;
  if (!title || !category) return res.status(400).json({ error: "Title and Category are required" });

  try {
    const text = "INSERT INTO offerings (title, dsc, long_dsc, price, discount, category, img) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *";
    const values = [title, dsc, long_dsc, price, discount, category, img];
    const { rows } = await query(text, values);
    res.status(201).json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put("/api/offerings/:id", async (req, res) => {
  const id = Number(req.params.id);
  const { title, dsc, long_dsc, price, discount, category, img } = req.body;
  try {
    const text = "UPDATE offerings SET title=$1, dsc=$2, long_dsc=$3, price=$4, discount=$5, category=$6, img=$7 WHERE id=$8 RETURNING *";
    const values = [title, dsc, long_dsc, price, discount, category, img, id];
    const { rows } = await query(text, values);
    res.json(rows[0] || null);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete("/api/offerings/:id", async (req, res) => {
  try {
    const { rows } = await query("DELETE FROM offerings WHERE id=$1 RETURNING *", [Number(req.params.id)]);
    res.json(rows[0] || null);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/offerings/:id", async (req, res) => {
  try {
    const { rows } = await query("SELECT * FROM offerings WHERE id=$1", [Number(req.params.id)]);
    if (rows.length === 0) return res.status(404).json({ error: "Not found" });
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// --- BOOKINGS API ---
app.get("/api/bookings", async (req, res) => {
  try {
    const { rows } = await query("SELECT * FROM bookings ORDER BY created_at DESC");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/bookings", async (req, res) => {
  const { user, serviceId, serviceTitle, serviceType, dateKey, startDate, endDate, time, duration, price } = req.body;
  if (!user || !user.name || !user.email || !user.phone || !serviceId) {
    return res.status(400).json({ error: "Missing required booking details (Name, Email, Phone, Service)" });
  }
  try {
    const text = `
      INSERT INTO bookings (user_name, user_email, user_phone, service_id, service_title, service_type, date_key, start_date, end_date, time, duration, price) 
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12) RETURNING *`;
    const values = [user.name, user.email, user.phone, serviceId, serviceTitle, serviceType, dateKey, startDate, endDate, time, duration, price];
    const { rows } = await query(text, values);
    res.status(201).json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// --- ORDERS API ---
app.post("/api/orders", async (req, res) => {
  const { customer_name, customer_email, customer_phone, customer_address, product_id, product_title, price, quantity, total_price } = req.body;
  if (!customer_name || !customer_email || !product_title || !price) {
    return res.status(400).json({ error: "Missing required order details" });
  }
  try {
    const text = `
      INSERT INTO orders (customer_name, customer_email, customer_phone, customer_address, product_id, product_title, price, quantity, total_price, status) 
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, 'pending') RETURNING *`;
    const values = [customer_name, customer_email, customer_phone, customer_address, product_id, product_title, price, quantity || 1, total_price];
    const { rows } = await query(text, values);
    res.status(201).json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/orders", async (req, res) => {
  const { email } = req.query;
  try {
    let text = "SELECT * FROM orders ORDER BY created_at DESC";
    let values = [];
    if (email) {
      text = "SELECT * FROM orders WHERE customer_email=$1 ORDER BY created_at DESC";
      values = [email];
    }
    const { rows } = await query(text, values);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put("/api/orders/:id/status", async (req, res) => {
  const { status } = req.body;
  if (!status) return res.status(400).json({ error: "Status is required" });
  try {
    const { rows } = await query("UPDATE orders SET status=$1 WHERE id=$2 RETURNING *", [status, Number(req.params.id)]);
    res.json(rows[0] || null);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// --- JOB APPLICATIONS API ---
app.post("/api/job-applications", async (req, res) => {
  const { name, age, gender, mobile, email, image_url } = req.body;
  console.log("📤 RECEIVED JOB APPLICATION:", { name, mobile, image_url });

  if (!name || !age || !gender || !mobile || !email) {
    console.error("❌ APPLICATION REJECTED: Missing fields");
    return res.status(400).json({ error: "All fields are required" });
  }

  try {
    const text = "INSERT INTO job_applications (name, age, gender, mobile, email, image_url, status) VALUES ($1, $2, $3, $4, $5, $6, 'pending') RETURNING *";
    const values = [name, Number(age), gender, mobile, email, image_url || null];
    const { rows } = await query(text, values);
    console.log("✅ APPLICATION SAVED ID:", rows[0].id, "Image:", rows[0].image_url);
    res.status(201).json(rows[0]);
  } catch (error) {
    console.error("❌ DB INSERT FAILED:", error.message);
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/job-applications", async (req, res) => {
  const { email } = req.query;
  try {
    let text = "SELECT * FROM job_applications ORDER BY created_at DESC";
    let values = [];
    if (email) {
      text = "SELECT * FROM job_applications WHERE email=$1 ORDER BY created_at DESC";
      values = [email];
    }
    const { rows } = await query(text, values);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put("/api/job-applications/:id/status", async (req, res) => {
  const { status } = req.body;
  if (!status) return res.status(400).json({ error: "Status required" });
  try {
    const { rows } = await query("UPDATE job_applications SET status=$1 WHERE id=$2 RETURNING *", [status, Number(req.params.id)]);
    res.json(rows[0] || null);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// --- CONTACT MESSAGES API ---
app.post("/api/contact-messages", async (req, res) => {
  const { name, email, phone, message } = req.body;
  try {
    const { rows } = await query("INSERT INTO contact_messages (name, email, phone, message) VALUES ($1, $2, $3, $4) RETURNING *", [name, email, phone, message]);
    res.status(201).json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/contact-messages", async (req, res) => {
  try {
    const { rows } = await query("SELECT * FROM contact_messages ORDER BY created_at DESC");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// --- SUBSCRIBERS & UPDATES API ---
app.post("/api/subscribers", async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ error: "A valid email is required" });
  try {
    const { rows } = await query("INSERT INTO subscribers (email) VALUES ($1) ON CONFLICT DO NOTHING RETURNING *", [email]);
    if (rows.length === 0) return res.status(409).json({ error: "Email already subscribed" });
    res.status(201).json(rows[0]);
  } catch (error) {
    if (error.code === '23505') return res.status(409).json({ error: "Email already subscribed" });
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/subscribers", async (req, res) => {
  try {
    const { rows } = await query("SELECT * FROM subscribers ORDER BY created_at DESC");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/subscriber-updates", async (req, res) => {
  const { info, scheduled_date } = req.body;
  try {
    const { rows } = await query("INSERT INTO subscriber_updates (info, scheduled_date, status) VALUES ($1, $2, 'pending') RETURNING *", [info, scheduled_date]);
    res.status(201).json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/subscriber-updates", async (req, res) => {
  try {
    const { rows } = await query("SELECT * FROM subscriber_updates ORDER BY scheduled_date DESC");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// --- CRM STATS API ---
app.get("/api/crm-stats", async (req, res) => {
  try {
    const [
      { rows: bookings },
      { rows: orders },
      { rows: applications },
      { rows: messages },
      { rows: products },
      { rows: trainers }
    ] = await Promise.all([
      query("SELECT * FROM bookings ORDER BY created_at DESC"),
      query("SELECT * FROM orders ORDER BY created_at DESC"),
      query("SELECT * FROM job_applications WHERE status = 'pending'"),
      query("SELECT * FROM contact_messages ORDER BY created_at DESC"),
      query("SELECT * FROM products ORDER BY created_at DESC"),
      query("SELECT * FROM trainers ORDER BY created_at DESC")
    ]);

    const bookingsRevenue = bookings.reduce((sum, item) => sum + (Number(item.price) || 0), 0);
    const ordersRevenue = orders.reduce((sum, item) => sum + (Number(item.total_price) || (Number(item.price) * (item.quantity || 1)) || 0), 0);
    const totalRevenue = bookingsRevenue + ordersRevenue;

    const uniqueUsersMap = new Map();
    bookings.forEach(b => { if (b.user_name) uniqueUsersMap.set(b.user_name, { name: b.user_name, type: 'Booking' }) });
    orders.forEach(o => { if (o.customer_name) uniqueUsersMap.set(o.customer_name, { name: o.customer_name, type: 'Order' }) });
    const uniqueCustomersList = Array.from(uniqueUsersMap.values());

    const recentBookings = bookings.slice(0, 5).map(b => ({ type: 'Booking', title: b.service_title, user: b.user_name, date: b.created_at, price: b.price }));
    const recentOrders = orders.slice(0, 5).map(o => ({ type: 'Order', title: o.product_title, user: o.customer_name, date: o.created_at, price: o.total_price || o.price }));
    const recentActivity = [...recentBookings, ...recentOrders]
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 5);

    res.json({
      metrics: {
        totalRevenue,
        bookingsRevenue,
        ordersRevenue,
        totalBookings: bookings.length,
        bookingsList: bookings,
        totalOrders: orders.length,
        ordersList: orders,
        totalUsers: uniqueCustomersList.length,
        uniqueCustomersList,
        pendingApplications: applications.length,
        applicationsList: applications,
        totalMessages: messages.length,
        messagesList: messages,
        totalProducts: products.length,
        productsList: products,
        totalTrainers: trainers.length,
        trainersList: trainers
      },
      recentActivity
    });
  } catch (error) {
    console.error("Error fetching CRM stats:", error);
    res.status(500).json({ error: error.message });
  }
});


// --- BACKGROUND WORKER: Scheduled Emails ---
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS }
});

setInterval(async () => {
  try {
    const now = new Date().toISOString();
    const { rows: dueUpdates } = await query("SELECT * FROM subscriber_updates WHERE status = 'pending' AND scheduled_date <= $1", [now]);

    if (dueUpdates && dueUpdates.length > 0) {
      for (const update of dueUpdates) {
        const { rows: subscribers } = await query("SELECT email FROM subscribers");

        if (subscribers && subscribers.length > 0) {
          const emails = subscribers.map(s => s.email).join(", ");

          if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
            try {
              await transporter.sendMail({
                from: process.env.EMAIL_USER,
                bcc: emails,
                subject: 'Update from Yogasuthra',
                text: update.info
              });
              await query("UPDATE subscriber_updates SET status = 'sent' WHERE id = $1", [update.id]);
            } catch (mailError) {
              console.error(`Failed to send email for update #${update.id}:`, mailError);
            }
          } else {
            console.warn(`Simulated sending update #${update.id}.`);
            await query("UPDATE subscriber_updates SET status = 'simulated' WHERE id = $1", [update.id]);
          }
        }
      }
    }
  } catch (err) {
    console.error("Background worker failed:", err);
  }
}, 60 * 1000);


// --- DATABASE MIGRATIONS --- //
const initDb = async () => {
    try {
        console.log("DB Migration: Checking for columns...");
        // Ensure image_url exists in job_applications
        await query("ALTER TABLE job_applications ADD COLUMN IF NOT EXISTS image_url TEXT");
        
        // Ensure img exists in trainers (important for hiring logic)
        await query("ALTER TABLE trainers ADD COLUMN IF NOT EXISTS img TEXT");
        
        // Ensure password_hash exists in users
        await query("ALTER TABLE users ADD COLUMN IF NOT EXISTS password_hash TEXT");
        
        console.log("DB Migration: Success.");
    } catch (e) {
        console.error("DB Migration Error:", e.message);
    }
};
initDb();

const PORT = 4242;
app.listen(PORT, () => {
  console.log(`✅✅✅ SERVER STARTED ON PORT ${PORT} ✅✅✅`);
});
