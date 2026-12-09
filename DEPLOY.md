# Guía de publicación: GitHub, Render y Vercel

## 1. Preparar MongoDB Atlas
1. Crea un clúster gratuito en MongoDB Atlas.
2. Crea un usuario de base de datos y guarda su contraseña de forma segura.
3. En Network Access, permite el acceso desde Render (para una prueba académica se puede habilitar `0.0.0.0/0`; restringe el acceso si tu configuración lo permite).
4. Copia el connection string y reemplaza usuario, contraseña y nombre de base de datos. No lo publiques en GitHub.

## 2. Publicar backend en Render
1. Sube la carpeta del proyecto a GitHub.
2. En Render crea un servicio **New + / Web Service** y conecta el repositorio.
3. Root Directory: `backend`.
4. Build Command: `npm install && npm run build`.
5. Start Command: `npm start`.
6. Agrega variables de entorno:
   - `NODE_ENV` = `production`
   - `MONGO_URI` = cadena privada de MongoDB Atlas
   - `MONGO_DB_NAME` = `biblioteca`
   - `CORS_ORIGIN` = URL final de Vercel (sin barra final). Mientras pruebas puedes usar el dominio exacto que Render/Vercel asignen.
7. Despliega y prueba `https://TU-API.onrender.com/health`. Debe responder `{"status":"ok"}`.
8. Prueba también `https://TU-API.onrender.com/api/v1/books`.

## 3. Conectar Angular con Render
1. Abre `frontend/src/environments/environment.ts`.
2. Cambia `apiUrl` por `https://TU-API.onrender.com/api/v1`.
3. Guarda el cambio y súbelo al repositorio del frontend.

## 4. GitHub para el frontend
Puedes usar un repositorio independiente para el frontend:
1. Crea en GitHub un repositorio vacío, por ejemplo `biblioteca-frontend`.
2. Abre una terminal dentro de la carpeta `frontend`.
3. Ejecuta:
   ```bash
   git init
   git add .
   git commit -m "feat: crear frontend Angular de biblioteca"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/biblioteca-frontend.git
   git push -u origin main
   ```
4. Para el backend puedes crear otro repositorio desde `backend` y repetir el proceso con el nombre `biblioteca-api`.

## 5. Desplegar frontend en Vercel
1. En Vercel elige **Add New / Project** e importa `biblioteca-frontend`.
2. Framework preset: Angular.
3. Build Command: `npm run build`.
4. Output Directory: `dist/practica-angular-fernando/browser`.
5. Root Directory: `./` si el repositorio contiene directamente los archivos de `frontend`.
6. Despliega.
7. Copia la URL de Vercel y actualiza `CORS_ORIGIN` en Render con ese dominio exacto. Luego vuelve a desplegar el backend si es necesario.

## Importante
- El backend depende de MongoDB Atlas para funcionar en internet.
- Render en el plan gratuito puede suspender el servicio cuando no recibe tráfico; la primera petición posterior puede tardar en responder.
- Nunca subas `.env`, contraseñas, tokens ni cadenas privadas a GitHub.
- No puedo publicar en tus cuentas sin que autorices y conectes esos servicios; esta carpeta queda preparada para que completes los pasos de acceso y despliegue.
