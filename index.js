const express = require('express');
const cors = require('cors');
const productsRouter = require('./src/routes/products');
const categoriesRouter = require('./src/routes/categories');
const { errorHandler, notFound } = require('./src/middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    name: 'Gestor API',
    version: '1.0.0',
    description: 'API REST para gestión de productos e inventario',
    endpoints: {
      products: '/api/products',
      categories: '/api/categories',
      stats: '/api/products/stats',
    },
  });
});

app.use('/api/products', productsRouter);
app.use('/api/categories', categoriesRouter);

app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
