import {
  Crown,
  Sparkles,
  PartyPopper,
  Scissors,
  Heart,
  Flower2,
  Palette,
  Gem,
} from 'lucide-react';

const services = [
  {
    id: 'bridal-makeup',
    name: 'Bridal Makeup',
    category: 'bridal',
    description:
      'Complete bridal transformation for your special day. Includes HD/Airbrush makeup, false lashes, and touch-up kit.',
    priceMin: 15000,
    priceMax: 50000,
    icon: Crown,
    popular: true,
  },
  {
    id: 'engagement-makeup',
    name: 'Engagement Makeup',
    category: 'bridal',
    description:
      'Elegant and radiant look for your engagement ceremony. Customized to match your outfit and theme.',
    priceMin: 8000,
    priceMax: 15000,
    icon: Gem,
    popular: true,
  },
  {
    id: 'party-makeup',
    name: 'Party Makeup',
    category: 'party',
    description:
      'Glamorous makeup for parties, receptions, and special events. Long-lasting and photo-ready finish.',
    priceMin: 3000,
    priceMax: 8000,
    icon: PartyPopper,
    popular: false,
  },
  {
    id: 'hair-styling',
    name: 'Hair Styling',
    category: 'hair',
    description:
      'Bridal and party hairstyling with extensions, braids, buns, and elegant updos tailored to your look.',
    priceMin: 1500,
    priceMax: 5000,
    icon: Scissors,
    popular: false,
  },
  {
    id: 'facial-treatment',
    name: 'Facial Treatment',
    category: 'skincare',
    description:
      'Deep cleansing, hydrating, and glow-enhancing facials to prep your skin for the big day.',
    priceMin: 1000,
    priceMax: 3500,
    icon: Sparkles,
    popular: false,
  },
  {
    id: 'skin-care',
    name: 'Skin Care',
    category: 'skincare',
    description:
      'Anti-aging, brightening, and hydrating treatments using premium products for lasting results.',
    priceMin: 2000,
    priceMax: 5000,
    icon: Heart,
    popular: false,
  },
  {
    id: 'mehandi',
    name: 'Mehandi',
    category: 'additional',
    description:
      'Intricate bridal and party mehandi designs — from traditional motifs to contemporary patterns.',
    priceMin: 500,
    priceMax: 2000,
    icon: Flower2,
    popular: false,
  },
  {
    id: 'saree-draping',
    name: 'Saree Draping',
    category: 'additional',
    description:
      'Professional saree draping in various styles — Nivi, Bengali, Gujarati, and more.',
    priceMin: 500,
    priceMax: 1000,
    icon: Palette,
    popular: false,
  },
];

export default services;
