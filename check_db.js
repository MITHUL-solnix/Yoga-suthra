import { query } from './server/db.js';
try {
    const r = await query('SELECT id, name, img FROM trainers');
    console.log(JSON.stringify(r.rows, null, 2));
    process.exit(0);
} catch (e) {
    console.error(e);
    process.exit(1);
}
