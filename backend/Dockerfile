# Imagen de desarrollo: usamos ts-node-dev para hot-reload, no build de producción.
FROM node:20-slim

# Prisma necesita openssl para generar el motor de consultas correctamente
RUN apt-get update -y && apt-get install -y openssl && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Instalamos dependencias primero para aprovechar el cache de Docker
COPY package*.json ./
RUN npm install

# Generamos el cliente de Prisma a partir del schema
COPY prisma ./prisma
RUN npx prisma generate

# Copiamos el resto del código (se sobreescribe con el volumen en docker-compose)
COPY . .

EXPOSE 3001

CMD ["npm", "run", "dev"]
