const db = require('./db');

const services = [
  ['Web Development','Modern responsive websites','💻'],
  ['UI/UX Design','User friendly designs','🎨'],
  ['SEO & Marketing','Grow traffic & sales','📈'],
];

const projects = [
  ['Business Website','React + Node + Tailwind','https://images.unsplash.com/photo-1502880191282-9c9dca3c8f9e','https://example.com'],
  ['Mobile App','Cross-platform mobile app','https://images.unsplash.com/photo-1590935217281-8e8d3d11e1a4','https://example.com'],
];

services.forEach(s => db.prepare('INSERT INTO services (title,description,icon) VALUES (?,?,?)').run(s[0], s[1], s[2]));
projects.forEach(p => db.prepare('INSERT INTO projects (title,description,image,link) VALUES (?,?,?,?)').run(p[0], p[1], p[2], p[3]));

console.log('Seed done');
process.exit();
