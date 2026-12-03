# Instrucciones para Codex — ÍTALO
Implementar una aplicación móvil real Android/iOS con Expo React Native y TypeScript, API NestJS, PostgreSQL/Prisma, panel administrativo React, Docker Compose y CI. Español, USD, zona America/Guayaquil. Menú y marca provisionales.
## Entregables
- apps/mobile: inicio, categorías, búsqueda, detalle, alérgenos, favoritos, carrito, checkout, registro/login, perfil, direcciones, historial y seguimiento, reservas y cancelaciones.
- apps/admin: gestión de menú, stock, pedidos, cocina, mesas, reservas, clientes y métricas; roles administrador, cocina y cliente.
- apps/api: OpenAPI, migraciones, seed, transacciones, validación de disponibilidad, precios calculados en servidor, idempotencia de checkout, estados de pedidos y pagos.
- Pagos exclusivamente simulados: aprobado, rechazado, pendiente; nunca pedir PAN/CVV reales. Separar interfaz de proveedor.
- Seguridad: Argon2id, tokens de corta duración y refresh rotatorio revocable, almacenamiento seguro móvil, RBAC y autorización por recurso, validación DTO, rate limits, CORS restrictivo, TLS en producción, secretos fuera de git, logs sin datos sensibles, auditoría, backups y restauración probada.
- Infraestructura: Docker no root, healthchecks, base de datos no expuesta públicamente, .env.example sin secretos, CI lint/typecheck/test/build, documentación de despliegue y rollback.
- Imágenes originales por plato, optimizadas y almacenadas localmente, no depender de URLs aleatorias. Si no hay generador de imágenes, usar ilustraciones SVG propias y documentar la limitación.
- Menú demo: Margherita, Diavola, Quattro Formaggi, Prosciutto e Funghi, Carbonara, Bolognese, Pesto, Lasagna, Risotto ai Funghi, Bruschetta, Caprese, Arancini, Tiramisù, Panna Cotta, Cannoli, limonada, espresso, agua.
- Diseño crema #F8F3E7, oliva #344B32, rojo #A3312C, accesibilidad y estados de carga/error/vacío.
## Criterios de aceptación
Ejecutar pruebas de integración y E2E: registro, acceso indebido denegado, pedido, precio manipulado rechazado/ignorado, pago fallido y aprobado, reserva concurrente, actualización de cocina. No afirmar que algo está listo sin ejecutar pruebas. Documentar comandos, datos ficticios y limitaciones. No desplegar ni activar cobros reales. Trabajar en rama separada y abrir PR.
