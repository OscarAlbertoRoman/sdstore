# SDStore

Tienda de productos digitales construida con Next.js 15, TypeScript, Tailwind CSS
y shadcn/ui. Los productos se entregan vía descarga protegida desde Google
Drive y los pagos se procesan con Mercado Pago (Checkout Pro).

## Stack

- **Next.js 15** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4** + **shadcn/ui** (basado en [Base UI](https://base-ui.com), no Radix)
- **Framer Motion** para animaciones, **Lucide** para iconos
- **Datos**: colecciones JSON (sin base de datos relacional) — ver [`lib/storage.ts`](lib/storage.ts)
- **Pagos**: Mercado Pago Checkout Pro
- **Archivos**: Google Drive (Service Account) con descarga protegida
- **Email**: Resend + React Email
- **Blog**: Markdown (`content/blog/*.md`) con frontmatter

## Arquitectura de datos

Los datos (productos, órdenes, clientes, cupones, reseñas, etc.) se guardan
como colecciones JSON a través de [`lib/storage.ts`](lib/storage.ts):

- **En desarrollo local**: se leen/escriben archivos reales en `/data/*.json`.
- **En Vercel**: como el filesystem de producción es de solo lectura, se
  persisten automáticamente en **Vercel Blob** (requiere `BLOB_READ_WRITE_TOKEN`).

No hace falta cambiar código para pasar de un entorno a otro: el adaptador se
elige solo según `process.env.VERCEL`.

## Primeros pasos (desarrollo local)

```bash
npm install
cp .env.example .env.local   # completar según necesidad, ver SETUP.md
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000).

El panel de administración está en `/admin` (contraseña definida en
`ADMIN_PASSWORD`, ver `.env.local`).

## Scripts

```bash
npm run dev     # servidor de desarrollo
npm run build   # build de producción
npm run start   # levanta el build de producción
npm run lint    # ESLint
```

## Estructura del proyecto

```
app/
  (site)/        → storefront público (home, catálogo, producto, blog, etc.)
  admin/          → panel de administración (protegido)
  api/            → API routes (checkout, webhooks, descargas, admin CRUD)
lib/
  data/           → capa de acceso a datos (products, orders, customers, coupons, reviews)
  storage.ts      → adaptador de persistencia (fs local / Vercel Blob)
  mercadopago.ts  → integración Checkout Pro
  google-drive.ts → descarga protegida de archivos
  email/          → plantillas y envío con Resend
  auth.ts         → sesión de admin (cookie firmada con HMAC)
components/
  site/           → componentes del storefront
  admin/          → componentes del panel
  ui/             → componentes shadcn/ui
data/             → seed de datos JSON para desarrollo local
content/blog/      → artículos del blog en Markdown
```

## Documentación de instalación y despliegue

Ver **[SETUP.md](SETUP.md)** para:

- Qué credenciales generar (Mercado Pago, Google Drive, Resend, Vercel Blob)
- Cómo desplegar en Vercel
- Consideraciones de seguridad

## Diseño

- Color de acento configurable vía `NEXT_PUBLIC_ACCENT_COLOR` (ver
  [`lib/site-config.ts`](lib/site-config.ts) y `app/globals.css`).
- Modo claro/oscuro con `next-themes`.
- Moneda configurable vía `NEXT_PUBLIC_CURRENCY` (por defecto `ARS`).
