export const siteConfig = {
  nombre: process.env.NEXT_PUBLIC_SITE_NAME || "SDStore",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  descripcion:
    "Productos digitales para acelerar tu trabajo: plantillas, prompts de IA, kits de diseño y automatizaciones, listos para descargar.",
  colorAcento: process.env.NEXT_PUBLIC_ACCENT_COLOR || "#6366f1",
  moneda: process.env.NEXT_PUBLIC_CURRENCY || "ARS",
  whatsappNumero: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
  redes: {
    instagram: "https://instagram.com/",
    x: "https://x.com/",
    youtube: "https://youtube.com/",
    linkedin: "https://linkedin.com/",
  },
  categorias: ["IA", "Diseño", "Marketing", "Programación", "Automatización", "Productividad"],
} as const;
