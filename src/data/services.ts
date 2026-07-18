export type ServiceCategory =
  | 'engagement'
  | 'haldi'
  | 'kids'
  | 'model-shoots'
  | 'pre-wedding'
  | 'wedding';

export interface Service {
  id: ServiceCategory;
  slug: string;
  name: string;
  description: string;
  heroImage: string;
  whatsappMessage: string;
}

export const services: Service[] = [
  {
    id: 'wedding',
    slug: 'wedding',
    name: 'Wedding Photography',
    description:
      'Cinematic coverage of your entire wedding celebration — from rituals to reception, every sacred moment preserved forever.',
    heroImage: '/images/wedding/wedding-01.webp',
    whatsappMessage: 'Hi! I\'d like to enquire about a Wedding Shoot.',
  },
  {
    id: 'pre-wedding',
    slug: 'pre-wedding',
    name: 'Pre-Wedding Shoots',
    description:
      'Romantic couple sessions at stunning locations, crafted into a cinematic love story before the big day.',
    heroImage: '/images/pre-wedding/pre-wedding-01.webp',
    whatsappMessage: 'Hi! I\'d like to enquire about a Pre-Wedding Shoot.',
  },
  {
    id: 'engagement',
    slug: 'engagement',
    name: 'Engagement Ceremonies',
    description:
      'Beautiful documentation of your engagement celebration — the ring exchange, the laughter, the love.',
    heroImage: '/images/engagement/engagement-01.webp',
    whatsappMessage: 'Hi! I\'d like to enquire about an Engagement Shoot.',
  },
  {
    id: 'haldi',
    slug: 'haldi',
    name: 'Haldi Ceremonies',
    description:
      'Vibrant, colorful coverage of your haldi function — capturing the joy, energy, and traditions.',
    heroImage: '/images/haldi/haldi-01.webp',
    whatsappMessage: 'Hi! I\'d like to enquire about a Haldi Shoot.',
  },
  {
    id: 'kids',
    slug: 'kids',
    name: 'Kids Photography',
    description:
      'Adorable milestone portraits and creative sessions for your little ones, with patience and playful energy.',
    heroImage: '/images/kids/kids-01.webp',
    whatsappMessage: 'Hi! I\'d like to enquire about a Kids Shoot.',
  },
  {
    id: 'model-shoots',
    slug: 'model-shoots',
    name: 'Model & Portfolio Shoots',
    description:
      'Professional portfolio and editorial shoots with cinematic lighting, dramatic composition, and bold styling.',
    heroImage: '/images/model-shoots/model-01.webp',
    whatsappMessage: 'Hi! I\'d like to enquire about a Model Shoot.',
  },
];
