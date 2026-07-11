# Imagen de desarrollo: usamos "next dev" para hot-reload, no build de producción.
FROM node:20-slim

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 3000

CMD ["npm", "run", "dev"]
