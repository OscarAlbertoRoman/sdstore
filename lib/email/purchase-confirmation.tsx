import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
} from "@react-email/components";
import { formatPrice } from "@/lib/format";
import { siteConfig } from "@/lib/site-config";
import type { Orden } from "@/lib/types";

interface PurchaseConfirmationEmailProps {
  orden: Orden;
  enlacesDescarga: { nombre: string; url: string }[];
}

export function PurchaseConfirmationEmail({ orden, enlacesDescarga }: PurchaseConfirmationEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>Tu compra en {siteConfig.nombre} fue aprobada</Preview>
      <Body style={{ backgroundColor: "#f4f4f5", fontFamily: "Arial, sans-serif", padding: "24px 0" }}>
        <Container style={{ backgroundColor: "#ffffff", borderRadius: 16, padding: 32, maxWidth: 480 }}>
          <Heading style={{ fontSize: 20, marginBottom: 4 }}>¡Gracias por tu compra!</Heading>
          <Text style={{ color: "#52525b" }}>
            Tu pago fue aprobado. Acá tenés los enlaces de descarga de tu compra en {siteConfig.nombre}.
          </Text>

          <Hr style={{ borderColor: "#e4e4e7", margin: "20px 0" }} />

          {orden.items.map((item) => (
            <Text key={item.productId} style={{ margin: "4px 0" }}>
              {item.nombre} × {item.cantidad} — {formatPrice(item.precioUnitario * item.cantidad)}
            </Text>
          ))}

          {orden.descuento ? (
            <Text style={{ color: "#52525b" }}>Descuento aplicado: -{formatPrice(orden.descuento)}</Text>
          ) : null}

          <Text style={{ fontWeight: "bold", fontSize: 16 }}>Total: {formatPrice(orden.total)}</Text>

          <Hr style={{ borderColor: "#e4e4e7", margin: "20px 0" }} />

          <Heading as="h2" style={{ fontSize: 16 }}>
            Tus descargas
          </Heading>
          {enlacesDescarga.map((enlace) => (
            <Section key={enlace.url} style={{ margin: "8px 0" }}>
              <Button
                href={enlace.url}
                style={{
                  backgroundColor: siteConfig.colorAcento,
                  color: "#ffffff",
                  padding: "10px 18px",
                  borderRadius: 8,
                  fontSize: 14,
                }}
              >
                Descargar {enlace.nombre}
              </Button>
            </Section>
          ))}

          <Text style={{ color: "#a1a1aa", fontSize: 12, marginTop: 24 }}>
            Los enlaces vencen en 7 días y tienen un máximo de usos por seguridad. Ante cualquier problema,
            respondé este email.
          </Text>
        </Container>
      </Body>
    </Html>
  );
}
