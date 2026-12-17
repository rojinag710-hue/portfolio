// Minimal full stack example: an Express server with a JSON file as the database.
const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const DB = path.join(__dirname, 'db.json');
const read = () => (fs.existsSync(DB) ? JSON.parse(fs.readFileSync(DB, 'utf8')) : []);
const write = (rows) => fs.writeFileSync(DB, JSON.stringify(rows, null, 2));

app.use(express.json());                                   // parse JSON request bodies
app.use(express.static(path.join(__dirname, 'public')));   // serve the front end

app.get('/api/users', (req, res) => res.json(read()));

app.post('/api/users', (req, res) => {
  const name = String(req.body.name || '').trim();
  if (!name) return res.status(400).json({ error: 'Name is required' });
  const rows = read();
  const user = { id: rows.length ? rows[rows.length - 1].id + 1 : 1, name };
  rows.push(user);
  write(rows);                                             // "database" write
  res.status(201).json(user);
});

app.listen(3000, () => console.log('Open http://localhost:3000'));
