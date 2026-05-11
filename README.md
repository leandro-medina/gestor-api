# Gestor API — REST API de Inventario

API REST construida con Node.js y Express para gestión de productos e inventario. Diseñada para conectarse con cualquier frontend como GestorPY.

## Tecnologías

- Node.js
- Express
- UUID
- CORS

## Instalación

```bash
git clone https://github.com/leandro-medina/gestor-api.git
cd gestor-api
npm install
npm start
```

El servidor corre en `http://localhost:3000`

## Endpoints

### Productos

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/products` | Listar todos los productos |
| GET | `/api/products/:id` | Obtener un producto |
| POST | `/api/products` | Crear producto |
| PUT | `/api/products/:id` | Actualizar producto |
| DELETE | `/api/products/:id` | Eliminar producto |
| GET | `/api/products/stats` | Estadísticas del inventario |

### Categorías

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/categories` | Listar categorías |
| POST | `/api/categories` | Crear categoría |
| DELETE | `/api/categories/:id` | Eliminar categoría |

## Filtros disponibles

```
GET /api/products?category=Electrónica
GET /api/products?search=laptop
GET /api/products?lowStock=true
```

## Ejemplo de respuesta

```json
{
  "success": true,
  "total": 5,
  "data": [
    {
      "id": "1",
      "name": "Laptop Dell Inspiron",
      "category": "Electrónica",
      "price": 850.00,
      "stock": 15,
      "minStock": 5,
      "sku": "DELL-INS-001"
    }
  ]
}
```

## Estructura del proyecto

```
gestor-api/
├── src/
│   ├── controllers/   ← lógica de negocio
│   ├── routes/        ← definición de rutas
│   ├── middleware/    ← manejo de errores
│   └── data/          ← base de datos JSON
├── index.js           ← entrada del servidor
└── package.json
```

---

Desarrollado por [Leandro Medina](https://github.com/leandro-medina)
