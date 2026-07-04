export type ProductFormat = "PDF" | "ZIP" | "PSD" | "MP4" | "Figma" | "Notion" | "Otro";

export interface Product {
  id: string;
  nombre: string;
  slug: string;
  descripcionCorta: string;
  descripcionCompleta: string;
  contenidoIncluido: string[];
  requisitos: string[];
  precio: number;
  precioAnterior?: number;
  categoria: string;
  imagen: string;
  imagenesAdicionales: string[];
  archivoGoogleDriveId: string;
  fechaActualizacion: string;
  tamanio: string;
  formato: ProductFormat;
  etiquetas: string[];
  destacado: boolean;
  activo: boolean;
  ventas: number;
  ratingPromedio: number;
  createdAt: string;
}

export type EstadoOrden = "pending" | "approved" | "rejected" | "cancelled";

export interface OrdenItem {
  productId: string;
  nombre: string;
  precioUnitario: number;
  cantidad: number;
}

export interface DescargaToken {
  token: string;
  productId: string;
  expiraEn: string;
  usosMaximos: number;
  usosRealizados: number;
}

export interface Orden {
  id: string;
  items: OrdenItem[];
  total: number;
  cuponAplicado?: string;
  descuento?: number;
  estado: EstadoOrden;
  clienteEmail: string;
  clienteNombre: string;
  mercadoPagoPreferenceId?: string;
  mercadoPagoPaymentId?: string;
  descargas: DescargaToken[];
  createdAt: string;
  updatedAt: string;
}

export interface Cliente {
  id: string;
  email: string;
  nombre: string;
  ordenesIds: string[];
  totalGastado: number;
  createdAt: string;
}

export type TipoDescuento = "porcentaje" | "monto_fijo";

export interface Cupon {
  id: string;
  codigo: string;
  tipo: TipoDescuento;
  valor: number;
  activo: boolean;
  usosMaximos?: number;
  usosRealizados: number;
  fechaExpiracion?: string;
  productosAplicables?: string[];
  createdAt: string;
}

export interface Review {
  id: string;
  productId: string;
  autorNombre: string;
  puntuacion: number;
  comentario: string;
  aprobado: boolean;
  createdAt: string;
}

export interface Testimonio {
  id: string;
  autorNombre: string;
  autorCargo?: string;
  contenido: string;
  puntuacion: number;
  avatar?: string;
}

export interface PreguntaFrecuente {
  id: string;
  pregunta: string;
  respuesta: string;
}

export interface SuscriptorNewsletter {
  email: string;
  createdAt: string;
}

export interface MensajeContacto {
  id: string;
  nombre: string;
  email: string;
  mensaje: string;
  createdAt: string;
}
