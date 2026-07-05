# Guía de instalación y despliegue

Esta guía lista, paso a paso, todas las credenciales que hay que generar
para que la tienda funcione en producción, y cómo desplegarla en Vercel.

## 1. Variables de entorno

Copiá `.env.example` a `.env.local` (desarrollo) y cargá las mismas
variables en el dashboard de Vercel (producción). Nunca subas `.env.local`
al repositorio (ya está en `.gitignore`).

### Sitio

| Variable | Descripción |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | URL pública del sitio (ej. `https://tutienda.com`). Se usa en metadata, sitemap, emails y back_urls de Mercado Pago. |
| `NEXT_PUBLIC_SITE_NAME` | Nombre de la tienda. |
| `NEXT_PUBLIC_ACCENT_COLOR` | Color de acento en formato hex (ej. `#6366f1`). |
| `NEXT_PUBLIC_CURRENCY` | Código de moneda ISO 4217 (ej. `ARS`, `MXN`, `COP`). |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Número con código de país sin `+` ni espacios (ej. `5491122334455`). Si se deja vacío, el botón de WhatsApp no se muestra. |

### Admin (`/admin`)

| Variable | Descripción |
|---|---|
| `ADMIN_PASSWORD` | Contraseña del panel de administración. Un solo admin, sin tabla de usuarios. |
| `ADMIN_SESSION_SECRET` | Secreto largo y aleatorio para firmar la cookie de sesión (ej. generar con `openssl rand -hex 32`). |

### Mercado Pago (Checkout Pro)

1. Entrá a [mercadopago.com/developers/panel](https://www.mercadopago.com/developers/panel) con tu cuenta de vendedor.
2. Creá una aplicación ("Crear aplicación").
3. En **Credenciales de producción** (o **Credenciales de prueba** para testear sin cobrar de verdad), copiá el **Access Token**.
4. En **Webhooks** de esa misma aplicación, configurá la URL `https://tudominio.com/api/webhooks/mercadopago` y copiá la **clave secreta** que te da MercadoPago para validar la firma.

| Variable | Descripción |
|---|---|
| `MERCADOPAGO_ACCESS_TOKEN` | Access Token (de prueba o producción). |
| `MERCADOPAGO_WEBHOOK_SECRET` | Clave secreta del webhook, para validar que las notificaciones vienen realmente de Mercado Pago. |

> Para probar el flujo completo sin cobrar de verdad, usá las
> [credenciales y tarjetas de prueba](https://www.mercadopago.com/developers/es/docs/checkout-pro/additional-content/your-integrations/test/cards)
> de MercadoPago.

### Google Drive (entrega de archivos)

Los archivos nunca se muestran públicamente: se sirven mediante streaming
proxy desde el backend, usando una cuenta de servicio.

1. Entrá a [Google Cloud Console](https://console.cloud.google.com/) y creá un proyecto (o usá uno existente).
2. Habilitá la **Google Drive API** (APIs & Services → Library).
3. Creá una **cuenta de servicio** (APIs & Services → Credentials → Create Credentials → Service Account).
4. Generá una **clave JSON** para esa cuenta de servicio y abrí el archivo descargado.
5. Copiá `client_email` → `GOOGLE_SERVICE_ACCOUNT_EMAIL`.
6. Copiá `private_key` → `GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY` (mantené los `\n` tal cual vienen en el JSON; el código los convierte a saltos de línea reales).
7. En Google Drive, **compartí cada archivo o carpeta** de productos con el email de la cuenta de servicio (como lector).
8. En el panel de admin, al crear/editar un producto, pegá el **ID del archivo** (no la URL completa) — es la parte de la URL de Drive entre `/d/` y `/view`.

| Variable | Descripción |
|---|---|
| `GOOGLE_SERVICE_ACCOUNT_EMAIL` | Email de la cuenta de servicio. |
| `GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY` | Clave privada de la cuenta de servicio. |

### Resend (emails transaccionales)

1. Creá una cuenta en [resend.com](https://resend.com).
2. Verificá tu dominio (Domains → Add Domain) para poder enviar desde tu propio email.
3. Generá una API Key (API Keys → Create API Key).

| Variable | Descripción |
|---|---|
| `RESEND_API_KEY` | API Key de Resend. |
| `RESEND_FROM_EMAIL` | Remitente, ej. `"SDStore <ventas@tudominio.com>"`. Sin dominio verificado, Resend solo permite enviar a la propia cuenta del desarrollador. |

### Vercel Blob (persistencia de datos en producción)

Como el filesystem de Vercel es de solo lectura, las colecciones JSON
(productos, órdenes, clientes, cupones, reseñas) se guardan en Vercel Blob.

1. En el dashboard de tu proyecto en Vercel: Storage → Create Database → Blob.
2. En **Access**, elegí **Private** (no Public). Las colecciones que se guardan acá incluyen emails de clientes y montos de compra — con Public, cualquiera que conozca o adivine la URL del blob podría leerlas sin autenticarse. El código ya está escrito para leer/escribir en modo `private` vía el SDK (nunca con la URL pública del blob). El modo de acceso **no se puede cambiar** después de creado el store, así que revisalo antes de confirmar.
3. Conectalo al proyecto; Vercel agrega `BLOB_READ_WRITE_TOKEN` automáticamente a las variables de entorno del proyecto.
4. Si corrés `vercel dev` localmente contra Blob real, copiá ese token a tu `.env.local` también. Si no, en local se usan archivos `/data/*.json` sin necesidad de este token.

| Variable | Descripción |
|---|---|
| `BLOB_READ_WRITE_TOKEN` | Token de lectura/escritura de Vercel Blob (lo genera Vercel al conectar el storage). |

### Analítica (opcional)

| Variable | Descripción |
|---|---|
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | ID de Google Analytics 4 (ej. `G-XXXXXXX`). |
| `NEXT_PUBLIC_GTM_ID` | ID de Google Tag Manager (ej. `GTM-XXXXXXX`). |
| `NEXT_PUBLIC_META_PIXEL_ID` | ID de Meta Pixel. |

Cada script solo se carga si su variable está definida.

## 2. Despliegue en Vercel

1. Subí el repositorio a GitHub/GitLab/Bitbucket.
2. En [vercel.com/new](https://vercel.com/new), importá el repositorio (Next.js se detecta automáticamente).
3. Cargá todas las variables de entorno de la sección anterior en **Project Settings → Environment Variables**.
4. Conectá **Vercel Blob** (Storage → Create Database → Blob) para que `BLOB_READ_WRITE_TOKEN` se agregue solo.
5. Desplegá. El primer deploy va a crear las colecciones JSON vacías en Blob automáticamente la primera vez que se lean (con datos de ejemplo si copiás el contenido de `/data/*.json` como seed manual, o vacías si preferís arrancar de cero).
6. Configurá el webhook de Mercado Pago apuntando a `https://tudominio.com/api/webhooks/mercadopago` (ver sección de Mercado Pago arriba).

## 3. Seguridad

- Las claves de Mercado Pago, Google Drive y Resend viven **solo** como
  variables de entorno del servidor — nunca se exponen al cliente ni se
  guardan en archivos de datos.
- El panel `/admin` usa una única contraseña (`ADMIN_PASSWORD`) y una cookie
  de sesión firmada con HMAC-SHA256 (`ADMIN_SESSION_SECRET`), `httpOnly`,
  `sameSite=lax` y `secure` en producción.
- Los enlaces de descarga son tokens aleatorios con expiración (7 días) y
  límite de usos (5), nunca el ID o URL real de Drive.
- Las rutas de API públicas (checkout, newsletter, contacto, reseñas, cupón)
  tienen rate limiting básico en memoria (ver `lib/security.ts`) — alcanza
  para una instancia; en un despliegue serverless multi-instancia es una
  barrera por instancia, no una garantía global.
- El webhook de Mercado Pago valida la firma (`x-signature`) contra
  `MERCADOPAGO_WEBHOOK_SECRET` antes de procesar cualquier notificación, y
  además vuelve a consultar el pago contra la API de Mercado Pago (nunca
  confía en el body de la notificación).
- Las acciones de administración usan cookies `sameSite=lax` sobre rutas que
  sólo aceptan `application/json` (no se pueden disparar desde un `<form>`
  HTML de otro sitio), lo que mitiga CSRF sin necesitar un token adicional.

## 4. Datos de ejemplo

El repositorio incluye 9 productos de ejemplo en `data/products.json` con
imágenes placeholder (`public/products/*.svg`) y un cupón de prueba
(`BIENVENIDO10`, 10%). Reemplazalos por tus productos reales desde el panel
de administración o editando el JSON directamente en desarrollo.
