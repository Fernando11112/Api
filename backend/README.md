# biblioteca-api

API REST sencilla para gestionar una biblioteca usando Node.js, Express, TypeScript y MongoDB.

## Estructura

Cada módulo tiene:
- model
- repository
- service
- controller
- routes

Módulos:
- authors
- books
- loans

## Instalación

```bash
npm install
cp .env.example .env
```

Configura `MONGO_URI` en `.env`. Si MongoDB está instalado localmente, se puede dejar:

```env
MONGO_URI=mongodb://localhost:27017
MONGO_DB_NAME=biblioteca
```

## Ejecutar

```bash
npm run dev
```

Para comprobar que compila:

```bash
npm run build
```

## URL base

`http://localhost:3000/api/v1`

## Endpoints

### Autores
- POST `/authors`
- GET `/authors`
- GET `/authors/:id`
- PUT `/authors/:id`
- DELETE `/authors/:id`

Ejemplo POST:

```json
{
  "name": "Gabriel Garcia Marquez",
  "nationality": "Colombiana",
  "birthYear": 1927
}
```

### Libros
- POST `/books`
- GET `/books`
- GET `/books/:id`
- PUT `/books/:id`
- DELETE `/books/:id`

Ejemplo POST:

```json
{
  "title": "Cien años de soledad",
  "isbn": "9780307474728",
  "authorId": "ID_DEL_AUTOR",
  "year": 1967
}
```

### Préstamos
- POST `/loans`
- GET `/loans`
- GET `/loans/:id`
- PUT `/loans/:id`
- DELETE `/loans/:id`

Ejemplo POST:

```json
{
  "bookId": "ID_DEL_LIBRO",
  "userName": "Juan Perez",
  "loanDate": "2026-09-29"
}
```

Para devolver un libro:

```json
{
  "returned": true
}
```

## Reglas de negocio

- No se puede eliminar un autor que tenga libros.
- Un libro prestado pasa a `available: false`.
- Un libro no disponible no se puede prestar.
- Al devolver un préstamo, se coloca `returnDate` y el libro vuelve a `available: true`.

## Pruebas

Se incluye el archivo `biblioteca.http` con ejemplos básicos para probar los endpoints.

## Despliegue en Render
- Build: `npm install && npm run build`
- Start: `npm start`
- Variables: `NODE_ENV=production`, `MONGO_URI`, `MONGO_DB_NAME=biblioteca` y `CORS_ORIGIN` con el dominio del frontend.
- Health check: `/health`.
