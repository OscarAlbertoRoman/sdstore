import { CheckCircle2, XCircle } from "lucide-react";
import { ReseedButton } from "@/components/admin/reseed-button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const integraciones = [
  {
    grupo: "Mercado Pago",
    items: [
      { label: "Access Token", env: "MERCADOPAGO_ACCESS_TOKEN" },
      { label: "Webhook Secret", env: "MERCADOPAGO_WEBHOOK_SECRET" },
    ],
  },
  {
    grupo: "Google Drive",
    items: [
      { label: "Email de la cuenta de servicio", env: "GOOGLE_SERVICE_ACCOUNT_EMAIL" },
      { label: "Clave privada de la cuenta de servicio", env: "GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY" },
    ],
  },
  {
    grupo: "Resend (emails)",
    items: [
      { label: "API Key", env: "RESEND_API_KEY" },
      { label: "Email remitente", env: "RESEND_FROM_EMAIL" },
    ],
  },
  {
    grupo: "Vercel Blob (datos en producción)",
    items: [
      { label: "Token de lectura/escritura (o BLOB_STORE_ID si es OIDC)", env: "BLOB_READ_WRITE_TOKEN" },
      { label: "Store ID (conexión vía OIDC)", env: "BLOB_STORE_ID" },
    ],
  },
];

export default function AdminConfiguracionPage() {
  return (
    <div className="flex max-w-2xl flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Configuración</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Por seguridad, las claves de las integraciones no se guardan desde este panel: viven como variables de
          entorno del servidor (ver <code>.env.example</code> y <code>SETUP.md</code> en el proyecto). Acá solo se
          muestra si cada una está configurada.
        </p>
      </div>

      {integraciones.map((grupo) => (
        <Card key={grupo.grupo}>
          <CardHeader>
            <CardTitle>{grupo.grupo}</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {grupo.items.map((item) => {
              const configurado = Boolean(process.env[item.env]);
              return (
                <div key={item.env} className="flex items-center justify-between text-sm">
                  <div>
                    <p>{item.label}</p>
                    <p className="text-xs text-muted-foreground">{item.env}</p>
                  </div>
                  {configurado ? (
                    <span className="flex items-center gap-1.5 text-brand">
                      <CheckCircle2 className="size-4" /> Configurado
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 text-muted-foreground">
                      <XCircle className="size-4" /> Falta configurar
                    </span>
                  )}
                </div>
              );
            })}
          </CardContent>
        </Card>
      ))}

      <Card>
        <CardHeader>
          <CardTitle>Datos de ejemplo</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <p className="text-sm text-muted-foreground">
            Si el store de Blob quedó vacío (por ejemplo, se conectó antes de que existiera este producto de
            prueba), usá este botón para recargar productos, cupones, testimonios y FAQ desde el repositorio.
            Sobreescribe lo que haya en Blob para esas colecciones — no toca órdenes ni clientes.
          </p>
          <ReseedButton />
        </CardContent>
      </Card>
    </div>
  );
}
