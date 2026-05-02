export type Category = 'Básica' | 'Intermedia' | 'Premium';

export interface Product {
  id: string;
  name: string;
  model: string;
  price: number;
  category: Category;
  description: string;
  features: string[];
  image: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 'm20',
    name: 'Alarma X-28 M20',
    model: 'M20',
    price: 45000,
    category: 'Básica',
    description: 'La solución ideal para quienes buscan protección esencial con la calidad X-28.',
    features: [
      'Sensor de movimiento incorporado',
      'Sirena de alta potencia',
      'Modo asalto programable'
    ],
    image: 'https://images.unsplash.com/photo-1558981403-c5f91dbbe980?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'm60',
    name: 'Alarma X-28 M60',
    model: 'M60',
    price: 62000,
    category: 'Intermedia',
    description: 'Equilibrio perfecto entre funciones avanzadas y facilidad de uso.',
    features: [
      'Control de presencia (Anti-asalto)',
      'Aviso de disparo remoto',
      'Dos controles remotos incluidos'
    ],
    image: 'https://images.unsplash.com/photo-1444491741275-3747c53c99b4?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'm80-gps',
    name: 'Alarma X-28 M80 GPS',
    model: 'M80 GPS',
    price: 125000,
    category: 'Premium',
    description: 'Máxima tecnología con localización satelital en tiempo real desde tu smartphone.',
    features: [
      'Localización GPS/GPRS',
      'Corte de motor a distancia',
      'Alertas al celular vía App'
    ],
    image: 'https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'm30-plus',
    name: 'Alarma X-28 M30 Plus',
    model: 'M30 Plus',
    price: 52000,
    category: 'Básica',
    description: 'Protección reforzada con sirena inteligente y bajo consumo de batería.',
    features: [
      'Bajo consumo de batería',
      'Sirena multitono',
      'Instalación simplificada'
    ],
    image: 'https://images.unsplash.com/photo-1615172282427-9a57ef2d142e?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'm65-presencia',
    name: 'Alarma X-28 M65 Presencia',
    model: 'M65',
    price: 75000,
    category: 'Intermedia',
    description: 'Sistema anti-asalto por presencia renovado, mayor alcance y seguridad.',
    features: [
      'Nuevo sensor de presencia',
      'Bloqueo de motor inteligente',
      'Modo ahorro de energía'
    ],
    image: 'https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'm90-smart',
    name: 'Alarma X-28 Smart Connect',
    model: 'Smart Connect',
    price: 140000,
    category: 'Premium',
    description: 'La vanguardia en seguridad para motos conectada totalmente a tu ecosistema digital.',
    features: [
      'Conexión Bluetooth avanzada',
      'Historial de eventos',
      'Diseño ultra compacto'
    ],
    image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&q=80&w=800'
  }
];
