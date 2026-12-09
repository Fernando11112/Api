# Biblioteca — Frontend Angular

Aplicación web para administrar libros, autores y préstamos mediante la API REST del proyecto.

## Requisitos
- Node.js 22.22.3 o superior (requisito de Angular CLI 22).
- npm.

## Instalación y ejecución
```bash
npm install
npm start
```
Abrir http://localhost:4200.

## Conectar con la API
Editar `src/environments/environment.ts` y cambiar `apiUrl` por la URL pública de la API en Render, terminada en `/api/v1`.

Ejemplo:
```ts
apiUrl: 'https://biblioteca-api.onrender.com/api/v1'
```

## Compilar para producción
```bash
npm run build
```
La salida se genera en `dist/practica-angular-fernando/browser`.

## Despliegue en Vercel
- Importar el repositorio del frontend.
- Framework preset: Angular.
- Root Directory: `frontend` si se usa el repositorio monorepo; si se publica este frontend en un repositorio separado, usar `./`.
- Build Command: `npm run build`.
- Output Directory: `dist/practica-angular-fernando/browser`.
- `vercel.json` incluye una regla para que las rutas de Angular carguen correctamente.

## Funcionalidades
- Consulta, creación, edición y eliminación de libros.
- Consulta, creación, edición y eliminación de autores.
- Registro de préstamos, devolución y eliminación de registros.
- Búsqueda, indicadores y panel adaptable a móvil.
