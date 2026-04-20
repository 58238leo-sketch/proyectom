# Paso 1: Construir la aplicación
FROM node:18-alpine as build-step
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Paso 2: Servir con Nginx
FROM nginx:alpine
# Copiamos los archivos construidos a la carpeta de Nginx
# NOTA: Cambia "nombre-de-tu-proyecto" por el nombre real que sale en tu carpeta /dist
COPY --from build-step /app/dist/nombre-de-tu-proyecto /usr/share/nginx/html
# Copiamos una configuración básica de Nginx para Angular
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80