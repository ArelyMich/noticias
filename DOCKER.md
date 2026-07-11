# Docker — NewsHub (entorno de desarrollo)

## 1. Preparar variables de entorno

Copia el archivo de ejemplo y ajústalo si quieres (los valores por defecto
ya funcionan con tu `backend/.env` actual):

```bash
cp .env.example .env
```

Este `.env` es SOLO para `docker-compose` (define el usuario/clave de Postgres,
el JWT_SECRET y la API key de noticias). Tu `backend/.env` no se toca y
sigue funcionando igual si corres el backend fuera de Docker.

## 2. Construir las imágenes

```bash
docker compose build
```

## 3. Levantar todo (Postgres + backend + frontend)

```bash
docker compose up -d
```

- Frontend: http://localhost:3000
- Backend: http://localhost:3001
- Postgres: localhost:5432

## 4. Aplicar las migraciones de Prisma (solo la primera vez o cuando agregues nuevas)

```bash
docker compose exec backend npx prisma migrate deploy
```

Si en algún momento cambias el `schema.prisma` y creas una migración nueva
desde tu máquina local, vuelve a correr ese mismo comando dentro del contenedor
para aplicarla en la base de datos de Docker.

## 5. Ver logs en vivo

```bash
docker compose logs -f backend
docker compose logs -f frontend
```

## 6. Apagar todo

```bash
docker compose down
```

Para borrar también los datos de Postgres (reinicio total de la base de datos):

```bash
docker compose down -v
```

## Notas

- El código de `backend/` y `frontend/` está montado como volumen, así que
  los cambios que hagas en tu editor se reflejan al instante (hot-reload),
  no necesitas reconstruir la imagen para cada cambio.
- Solo necesitas volver a correr `docker compose build` cuando cambies
  `package.json` (nuevas dependencias) o algo dentro de los `Dockerfile`.
- `node_modules` y `.next` quedan en volúmenes separados para que no se
  mezclen con los de tu máquina (evita el clásico error de dependencias
  nativas compiladas para otro sistema operativo).
