export type Service = {
  id: string;
  name: string;
  description: string;
  priceLabel: string;
  durationMinutes: number;
  image: string;
};

// Personalize este arquivo antes de publicar. Valores e serviços abaixo são exemplos visuais.
export const siteConfig = {
  name: 'ATELIÊ BARBER',
  eyebrow: 'BARBEARIA CONTEMPORÂNEA',
  headline: 'MAIS QUE UM CORTE.\nUMA IDENTIDADE.',
  subheadline: 'Estilo, personalidade e precisão em cada detalhe.',
  whatsapp: '', // Ex.: 5581999999999 — deixe vazio até receber o número real.
  address: '',
  city: '',
  instagram: '',
  businessHoursLabel: 'Horários a configurar',
  bookingEnabled: false, // Só altere para true depois de configurar e testar o Supabase.
};

// Troque os serviços, imagens, preços e durações pelos dados confirmados da barbearia.
export const services: Service[] = [
  {
    id: 'corte',
    name: 'Corte',
    description: 'Um visual pensado para combinar com sua personalidade.',
    priceLabel: 'Preço a definir',
    durationMinutes: 30,
    image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1000&q=85',
  },
  {
    id: 'barba',
    name: 'Barba',
    description: 'Acabamento preciso e cuidado em cada linha.',
    priceLabel: 'Preço a definir',
    durationMinutes: 30,
    image: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=1000&q=85',
  },
  {
    id: 'combo',
    name: 'Cabelo + barba',
    description: 'Uma experiência completa, do início ao acabamento.',
    priceLabel: 'Preço a definir',
    durationMinutes: 60,
    image: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=1000&q=85',
  },
];

// Imagens demonstrativas. Substitua pelas fotos autorizadas da barbearia.
export const gallery = [
  'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=1100&q=85',
  'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=1100&q=85',
  'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1100&q=85',
  'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=1100&q=85',
];
