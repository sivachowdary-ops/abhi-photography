export interface PackageInclusion {
  text: string;
  icon: 'camera' | 'video' | 'album' | 'drone' | 'live' | 'extras';
}

export interface Package {
  name: string;
  price: string;
  featured: boolean;
  inclusions: PackageInclusion[];
  ctaMessage: string;
}

export const packages: Package[] = [
  {
    name: 'Silver',
    price: 'Contact Now',
    featured: false,
    inclusions: [
      { text: 'Pre-Wedding — Only Photos', icon: 'camera' },
      { text: 'PK & Haldi', icon: 'camera' },
      { text: 'Wedding', icon: 'camera' },
      { text: 'Reception', icon: 'camera' },
      { text: 'Only Traditional Photography', icon: 'camera' },
      { text: '30 Sheets Album', icon: 'album' },
      { text: 'Full Length Edited Video', icon: 'video' },
    ],
    ctaMessage: 'Hi! I\'d like to enquire about the Silver photoshoot package.',
  },
  {
    name: 'Gold',
    price: 'Contact Now',
    featured: false,
    inclusions: [
      { text: 'Pre-Wedding — Photos & Song', icon: 'camera' },
      { text: 'PK & Haldi', icon: 'camera' },
      { text: 'Wedding', icon: 'camera' },
      { text: 'Reception', icon: 'camera' },
      { text: 'Traditional Photography & 1 Candid Photographer', icon: 'camera' },
      { text: '1 Candid Video', icon: 'video' },
      { text: '80 Sheets Album', icon: 'album' },
      { text: 'Full Length Edited Video', icon: 'video' },
    ],
    ctaMessage: 'Hi! I\'d like to enquire about the Gold photoshoot package.',
  },
  {
    name: 'Platinum',
    price: 'Contact Now',
    featured: true,
    inclusions: [
      { text: 'Pre-Wedding Shoot — Photo & Video Song', icon: 'camera' },
      { text: 'Engagement', icon: 'camera' },
      { text: 'PK & Haldi', icon: 'camera' },
      { text: 'Wedding', icon: 'camera' },
      { text: 'Reception', icon: 'camera' },
      { text: 'Traditional Video & Photo, Candid Photo & Video, Drone, YouTube Live, LED Walls', icon: 'extras' },
      { text: '100 Sheets Album', icon: 'album' },
      { text: '50 Sheets Mini Album', icon: 'album' },
      { text: 'Unlimited Full Length Edited Video', icon: 'video' },
    ],
    ctaMessage: 'Hi! I\'d like to enquire about the Platinum photoshoot package.',
  },
];
