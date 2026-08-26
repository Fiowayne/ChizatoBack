# Backend — Chisato Zone (Control de Stock)

API REST para el sistema de gestión de inventario y ventas.

**Repositorio:** https://github.com/LeandroVerdun/chizatoBack  
**Demo:** https://chizatoback.onrender.com  
**Frontend relacionado:** https://github.com/LeandroVerdun/d-project (o repo frontend correspondiente)

## Tecnologías

- Node.js + Express 5
- MongoDB + Mongoose
- JWT + bcryptjs
- Multer (carga de imágenes)
- Morgan, CORS, dotenv

## Estructura

```
chizatoBack-main/
├── index.js                 # Servidor Express
├── initAdmin.js             # Script usuario admin inicial
├── uploads/products/        # Imágenes subidas
└── src/
    ├── models/              # User, Product, Cart, Order
    ├── controllers/         # Lógica de negocio
    ├── routes/              # Endpoints API
    └── middleware/          # auth, upload
```

## Modelo de datos

### User

| Campo | Tipo | Descripción |
|-------|------|-------------|
| name | String | Nombre |
| email | String | Email único |
| password | String | Hash bcrypt |
| isAdmin | Boolean | Rol admin |
| isSuspended | Boolean | Cuenta suspendida |

### Product

| Campo | Tipo | Descripción |
|-------|------|-------------|
| name | String | Nombre único |
| stock | Number | Inventario (≥ 0) |
| description | String | Descripción |
| category | String | Categoría |
| author | String | Autor |
| image | String | `/uploads/...` o URL |
| rating | Number | 1-5 |
| price | Number | Precio ARS |
| lastStockControlDate | Date | Último control stock |

## Endpoints principales

### Usuarios `/api/users`

| Método | Ruta | Acceso |
|--------|------|--------|
| POST | /register | Público |
| POST | /login | Público |
| GET | / | Admin |
| GET | /:id | Admin o self |
| PUT | /:id | Admin o self |
| DELETE | /:id | Admin |

### Productos `/api/products`

| Método | Ruta | Acceso |
|--------|------|--------|
| GET | / | Público |
| GET | /search?q= | Público |
| GET | /:id | Público |
| POST | /upload-image | Admin (multipart) |
| POST | / | Admin |
| PUT | /:id | Admin |
| DELETE | /:id | Admin |
| PATCH | /adjust-stock/:productId | Admin |

### Carrito `/api/cart` · Órdenes `/api/orders`

Requieren JWT. Ver documentación completa en `../docs/DOCUMENTACION_TECNICA.md`.

## Variables de entorno

Copiá `.env.example` a `.env`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/control-stock
JWT_SECRET=tu_secreto_jwt_muy_seguro
CORS_ORIGINS=http://localhost:5173,https://chisato-lib2.netlify.app
```

## Instalación

```bash
npm install
copy .env.example .env
node initAdmin.js
npm start
```

Admin por defecto: `chizato@gmail.com` / `1234`

## Seguridad

- Rutas admin protegidas con `verifyToken` + `isAdmin`
- Perfil de usuario: `isAdminOrSelf`
- Middleware 404 global para rutas inexistentes
- Validaciones de stock, precio, email y contraseña

## Carga de imágenes

- `POST /api/products/upload-image` con campo `image` (file)
- Guardadas en `uploads/products/`
- Servidas en `GET /uploads/products/<archivo>`

## Documentación del proyecto

- [Documentación técnica completa](../docs/DOCUMENTACION_TECNICA.md)
- [Relevamiento versiones](../docs/RELEVAMIENTO_VERSIONES.md)
- [Mockup](../docs/mockup.html)
- [Guía Trello](../docs/TRELLO.md)
