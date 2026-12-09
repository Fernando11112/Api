# Proyecto Biblioteca API + Angular

Proyecto académico de gestión de biblioteca. Incluye API REST en Node.js/Express/TypeScript/MongoDB y frontend Angular.

## Estructura
- `backend/`: API con módulos de autores, libros y préstamos.
- `frontend/`: aplicación Angular con interfaz responsive.
- `backend/render.yaml`: configuración base para desplegar el backend en Render.
- `frontend/vercel.json`: configuración para rutas de Angular en Vercel.

## Funcionalidades
- Libros: listar, crear, editar y eliminar.
- Autores: listar, crear, editar y eliminar.
- Préstamos: registrar, listar, devolver y eliminar.
- Panel de resumen y búsqueda.

## Ejecutar localmente
### Backend
```bash
cd backend
npm install
cp .env.example .env
# Configura MONGO_URI y MONGO_DB_NAME en .env
npm run dev
```
API: `http://localhost:3000/api/v1`; salud: `http://localhost:3000/health`.

### Frontend
En otra terminal:
```bash
cd frontend
npm install
npm start
```
Frontend: `http://localhost:4200`.

Antes de ejecutar el frontend, revisa `frontend/src/environments/environment.ts` y confirma la URL de la API.

## Despliegue
Consulta `DEPLOY.md` para el paso a paso de MongoDB Atlas, Render, GitHub y Vercel.
