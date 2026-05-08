import fs from 'fs';
import path from 'path';

const envPath = path.resolve('../.env');
const data = fs.readFileSync(envPath, 'utf8');
console.log(JSON.stringify(data));
