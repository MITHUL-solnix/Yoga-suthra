// server/drizzle/schema.js
import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const bookings = pgTable("bookings", {
  id: serial("id").primaryKey(),
  user_name: text("user_name").notNull(),
  user_email: text("user_email").notNull(),
  user_phone: text("user_phone").notNull(),
  service_id: text("service_id").notNull(),
  service_title: text("service_title").notNull(),
  service_type: text("service_type").notNull(),
  date_key: text("date_key").notNull(),
  start_date: text("start_date").notNull(),
  end_date: text("end_date").notNull(),
  time: text("time").notNull(),
  duration: text("duration").notNull(),
  price: text("price").notNull(), // Assuming price is stored as string/number but text is safer for simple storage without rigorous decimal handling requirements yet
  created_at: timestamp("created_at").defaultNow().notNull(),
});

