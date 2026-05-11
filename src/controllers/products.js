const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const dbPath = path.join(__dirname, '../data/db.json');

const readDB = () => JSON.parse(fs.readFileSync(dbPath, 'utf-8'));
const writeDB = (data) => fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));

const getAll = (req, res) => {
  const { category, search, lowStock } = req.query;
  let { products } = readDB();

  if (category) {
    products = products.filter((p) => p.category.toLowerCase() === category.toLowerCase());
  }
  if (search) {
    products = products.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.toLowerCase().includes(search.toLowerCase())
    );
  }
  if (lowStock === 'true') {
    products = products.filter((p) => p.stock <= p.minStock);
  }

  res.json({ success: true, total: products.length, data: products });
};

const getOne = (req, res) => {
  const { products } = readDB();
  const product = products.find((p) => p.id === req.params.id);
  if (!product) return res.status(404).json({ success: false, message: 'Producto no encontrado' });
  res.json({ success: true, data: product });
};

const create = (req, res) => {
  const { name, category, price, stock, minStock, sku, description } = req.body;
  if (!name || !category || price == null || stock == null || !sku) {
    return res.status(400).json({ success: false, message: 'Faltan campos requeridos: name, category, price, stock, sku' });
  }

  const db = readDB();
  const exists = db.products.find((p) => p.sku === sku);
  if (exists) return res.status(400).json({ success: false, message: 'Ya existe un producto con ese SKU' });

  const newProduct = { id: uuidv4(), name, category, price, stock, minStock: minStock || 0, sku, description: description || '' };
  db.products.push(newProduct);
  writeDB(db);

  res.status(201).json({ success: true, message: 'Producto creado', data: newProduct });
};

const update = (req, res) => {
  const db = readDB();
  const index = db.products.findIndex((p) => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ success: false, message: 'Producto no encontrado' });

  db.products[index] = { ...db.products[index], ...req.body, id: req.params.id };
  writeDB(db);

  res.json({ success: true, message: 'Producto actualizado', data: db.products[index] });
};

const remove = (req, res) => {
  const db = readDB();
  const index = db.products.findIndex((p) => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ success: false, message: 'Producto no encontrado' });

  db.products.splice(index, 1);
  writeDB(db);

  res.json({ success: true, message: 'Producto eliminado' });
};

const getStats = (req, res) => {
  const { products } = readDB();
  const stats = {
    total: products.length,
    sinStock: products.filter((p) => p.stock === 0).length,
    stockBajo: products.filter((p) => p.stock > 0 && p.stock <= p.minStock).length,
    stockOk: products.filter((p) => p.stock > p.minStock).length,
    valorTotal: products.reduce((acc, p) => acc + p.price * p.stock, 0).toFixed(2),
  };
  res.json({ success: true, data: stats });
};

module.exports = { getAll, getOne, create, update, remove, getStats };
