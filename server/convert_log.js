import fs from 'fs';
const data = fs.readFileSync('migration.log', 'utf16le');
fs.writeFileSync('migration_utf8.log', data, 'utf8');
