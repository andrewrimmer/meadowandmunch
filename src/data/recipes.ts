export interface Recipe {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  ingredients: string[];
  tags: string[];
  image: string;
  nutritionalInfo: {
    vitaminC: 'high' | 'medium' | 'low';
    calcium: 'high' | 'medium' | 'low';
    fibre: 'high' | 'medium' | 'low';
  };
}

export const recipes: Recipe[] = [
  {
    slug: 'meadow-harvest-bowl',
    name: 'Meadow Harvest Bowl',
    tagline: 'A daily essential',
    description:
      'A generous base of premium timothy hay topped with hand-picked coriander, vibrant red bell pepper ribbons, and a scattering of fresh parsley. The perfect everyday bowl for a happy, healthy piggy.',
    ingredients: [
      'Premium timothy hay',
      'Fresh coriander',
      'Red bell pepper ribbons',
      'Flat-leaf parsley',
      'A pinch of dried chamomile',
    ],
    tags: ['Timothy Hay Base', 'Vitamin C Rich', 'Daily Staple'],
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&h=400&fit=crop',
    nutritionalInfo: { vitaminC: 'high', calcium: 'low', fibre: 'high' },
  },
  {
    slug: 'summer-dandelion-feast',
    name: 'Summer Dandelion Feast',
    tagline: 'Seasonal favourite',
    description:
      'Freshly foraged dandelion greens paired with crisp romaine hearts and a delicate scatter of chamomile flowers. A light, refreshing meal that captures the essence of a British summer meadow.',
    ingredients: [
      'Foraged dandelion greens',
      'Romaine lettuce hearts',
      'Chamomile flowers',
      'Fresh basil leaves',
      'Timothy hay nest',
    ],
    tags: ['Foraged Greens', 'Low Calcium', 'Seasonal'],
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&h=400&fit=crop',
    nutritionalInfo: { vitaminC: 'medium', calcium: 'low', fibre: 'high' },
  },
  {
    slug: 'autumn-root-medley',
    name: 'Autumn Root Medley',
    tagline: 'Warming & wholesome',
    description:
      'Thin parsnip shavings and sweet carrot batons arranged over a bed of orchard grass hay, finished with a sprig of fresh mint. A hearty, grounding meal for the cooler months.',
    ingredients: [
      'Parsnip shavings',
      'Carrot batons',
      'Orchard grass hay',
      'Fresh mint sprig',
      'A scatter of dill fronds',
    ],
    tags: ['Root Vegetables', 'Vitamin A Rich', 'Autumn Pick'],
    image: 'https://images.unsplash.com/photo-1606923829579-0cb981a83e2e?w=600&h=400&fit=crop',
    nutritionalInfo: { vitaminC: 'medium', calcium: 'low', fibre: 'high' },
  },
  {
    slug: 'classic-forage-box',
    name: 'The Classic Forage Box',
    tagline: 'Our bestseller',
    description:
      'Our signature curated box — a generous mix of timothy and meadow hay, seasonal herbs, and hand-selected vegetables. Everything your guinea pig needs in one beautifully presented box.',
    ingredients: [
      'Timothy & meadow hay blend',
      'Seasonal herb selection',
      'Green bell pepper strips',
      'Cucumber rounds',
      'Fresh coriander bunch',
    ],
    tags: ['Best Seller', 'Complete Meal', 'Vet Approved'],
    image: 'https://images.unsplash.com/photo-1490818387583-1baba5e638af?w=600&h=400&fit=crop',
    nutritionalInfo: { vitaminC: 'high', calcium: 'low', fibre: 'high' },
  },
  {
    slug: 'spring-herb-garden',
    name: 'Spring Herb Garden',
    tagline: 'Fragrant & fresh',
    description:
      'A fragrant celebration of spring — fresh basil, coriander, and flat-leaf parsley tumbled over a hay base with tender baby gem lettuce leaves. Aromatic, nutritious, and irresistible.',
    ingredients: [
      'Fresh basil',
      'Coriander sprigs',
      'Flat-leaf parsley',
      'Baby gem lettuce',
      'Timothy hay base',
    ],
    tags: ['Herb Rich', 'Vitamin C Rich', 'Spring Special'],
    image: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=600&h=400&fit=crop',
    nutritionalInfo: { vitaminC: 'high', calcium: 'medium', fibre: 'high' },
  },
  {
    slug: 'winter-warming-plate',
    name: 'Winter Warming Plate',
    tagline: 'Cosy season staple',
    description:
      'A comforting winter meal of sweet potato slices, kale ribbons, and a generous portion of premium hay. Packed with vitamins to keep your piggy in peak condition through the colder months.',
    ingredients: [
      'Curly kale ribbons',
      'Tender broccoli florets',
      'Carrot coins',
      'Red pepper dice',
      'Premium timothy hay',
    ],
    tags: ['Vitamin Boost', 'Winter Warmer', 'Immunity Support'],
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=600&h=400&fit=crop',
    nutritionalInfo: { vitaminC: 'high', calcium: 'medium', fibre: 'high' },
  },
  {
    slug: 'mediterranean-munch',
    name: 'Mediterranean Munch',
    tagline: 'A taste of sunshine',
    description:
      'Inspired by sun-drenched herb gardens — fresh oregano, cherry tomato halves, and tender courgette ribbons over a fragrant hay base. A little holiday on a plate for your piggy.',
    ingredients: [
      'Cherry tomato halves',
      'Courgette ribbons',
      'Fresh oregano',
      'Romaine leaves',
      'Meadow hay base',
    ],
    tags: ['Hydrating', 'Low Calcium', 'Summer Fresh'],
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=400&fit=crop',
    nutritionalInfo: { vitaminC: 'high', calcium: 'low', fibre: 'medium' },
  },
  {
    slug: 'berry-meadow-bowl',
    name: 'Berry Meadow Bowl',
    tagline: 'A special treat',
    description:
      'An occasional indulgence — a small portion of fresh strawberry slices and blueberries nestled among fragrant meadow hay and fresh mint. Perfect as a weekend treat for a well-loved piggy.',
    ingredients: [
      'Strawberry slices',
      'A scattering of blueberries',
      'Fresh mint leaves',
      'Meadow hay',
      'Chamomile flower garnish',
    ],
    tags: ['Treat Meal', 'Antioxidant Rich', 'Weekend Special'],
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&h=400&fit=crop',
    nutritionalInfo: { vitaminC: 'high', calcium: 'low', fibre: 'medium' },
  },
];
