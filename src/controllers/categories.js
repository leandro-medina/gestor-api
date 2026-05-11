const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const dbPath = path.join(__dirname, '../data/db.json');
const readDB = () => JSON.parse(fs.readFileSync(dbPath, 'utf-8'));
const writeDB = (data) => fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));

const getAll = (req, res) => {
  const { categories } = readDB();
  res.json({ success: true, total: categories.length, data: categories });
};

const create = (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ success: false, message: 'El nombre es requerido' });

  const db = readDB();
  const exists = db.categories.find((c) => c.name.toLowerCase() === name.toLowerCase());
  if (exists) return res.status(400).json({ success: false, message: 'Ya existe esa categoría' });

  const newCategory = { id: uuidv4(), name };
  db.categories.push(newCategory);
  writeDB(db);

  res.status(201).json({ success: true, message: 'Categoría creada', data: newCategory });
};

const remove = (req, res) => {
  const db = readDB();
  const index = db.categories.findIndex((c) => c.id === req.params.id);
  if (index === -1) return res.status(404).json({ success: false, message: 'Categoría no encontrada' });

  db.categories.splice(index, 1);
  writeDB(db);

  res.json({ success: true, message: 'Categoría eliminada' });
};

module.exports = { getAll, create, remove };
