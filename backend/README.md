# Kristy Extensiones 2.1
Tienda estática para GitHub Pages con catálogo, búsqueda, filtros, fichas, favoritos y formulario de propuestas. El frontend funciona sin API con catálogo local; la recepción persistente y el catálogo administrado requieren desplegar el Worker.

## Backend Cloudflare (opcional, recomendado)
1. Instala Wrangler y autentícate: `npm i -g wrangler` y `wrangler login`.
2. Crea D1: `wrangler d1 create kristy-extensiones`. Copia el ID a `backend/wrangler.toml`.
3. Ejecuta el esquema: `wrangler d1 execute kristy-extensiones --remote --file=backend/schema.sql`.
4. En `backend/wrangler.toml`, configura el ID D1 y un nombre de Worker único.
5. Desde `backend/`: `wrangler secret put ADMIN_TOKEN` y establece un token largo y aleatorio. No lo pongas en el frontend ni en Git.
6. Despliega: `wrangler deploy`.
7. Edita `config.js` y asigna la URL del Worker a `apiBase`; publica el cambio en Pages.

## API
- `GET /api/health`
- `GET /api/extensions` (solo publicadas)
- `POST /api/proposals` (validación y límite básico por IP)
- `GET /api/admin/proposals` (Bearer ADMIN_TOKEN)
- `POST /api/admin/proposals/status` (Bearer ADMIN_TOKEN)
- `POST /api/admin/extensions` (Bearer ADMIN_TOKEN; crea/actualiza una ficha)

## Importante
El panel de administración visual no se expone públicamente en el frontend: la API exige un secreto guardado en Cloudflare. Esta entrega incluye endpoints administrativos, pero aún no una interfaz de gestión; usa un cliente API seguro para administrarlos. Las propuestas quedan pendientes y no se publican automáticamente. La descarga del catálogo local se conserva como enlace existente, no se declara verificada por este cambio. El Worker no almacena paquetes ZIP ni imágenes todavía.
