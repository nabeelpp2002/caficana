export interface CoffeeProduct {
  id: string;
  name: string;
  description: string;
  price: string;
  rating: number;
  image: string;
  features: string[];
}

export const coffeeProducts: CoffeeProduct[] = [
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    description: 'Cappuccino is a latte made with more foam than steamed milk, often topped with cocoa powder.',
    price: '$3.50',
    rating: 4.9,
    image: '/coffee/cappuccino.jpg',
    features: ['Espresso', 'Steamed Milk', 'Foam']
  },
  {
    id: 'latte',
    name: 'Latte',
    description: 'Latte is a coffee drink made with espresso and steamed milk. Rich, creamy, balanced.',
    price: '$4.00',
    rating: 5.0,
    image: '/coffee/latte.jpg',
    features: ['Espresso', 'Steamed Milk', 'Light Foam']
  },
  {
    id: 'mocha',
    name: 'Mocha',
    description: 'Mocha is a coffee beverage where dark espresso meets rich chocolate and creamy milk.',
    price: '$4.50',
    rating: 4.7,
    image: '/coffee/mocha.jpg',
    features: ['Espresso', 'Chocolate', 'Steamed Milk']
  }
];

export interface FeatureHighlight {
  title: string;
  description: string;
  position: 'left' | 'right';
}

export const features: FeatureHighlight[] = [
  {
    title: 'Ethically Sourced Beans',
    description: 'We partner directly with independent farmers across the globe to ensure fair wages and sustainable agricultural practices, bringing you the purest expression of their terroir.',
    position: 'left'
  },
  {
    title: 'Artisanal Roasting Process',
    description: 'Each batch is roasted in-house using vintage equipment upgraded with modern precision sensors, allowing us to unlock the distinct flavor profile and natural sweetness of every origin.',
    position: 'right'
  },
  {
    title: 'Atmosphere of Inspiration',
    description: 'Our cafe spaces are designed to foster creativity and connection. Between the warm lighting, curated acoustics, and minimalist aesthetic, it is the perfect sanctuary for your daily ritual.',
    position: 'left'
  },
  {
    title: 'Master Barista Craft',
    description: 'Our baristas undergo rigorous sensory training to ensure every shot is pulled to perfection and every pour creates the ideal microfoam texture for an unforgettable cup.',
    position: 'right'
  }
];
