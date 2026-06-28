const PRODUCTS = [
  {
    id: 1, name: 'Arc Floor Lamp', category: 'Lighting',
    price: 340, emoji: '🪔',
    desc: 'Precision-bent steel arm with a hand-spun shade. Adjustable height, dimmable.',
    badge: 'New',
    specs: { Material: 'Steel, linen', Height: '160 – 180 cm', Bulb: 'E27, max 60W', Finish: 'Matte black' }
  },
  {
    id: 2, name: 'Travertine Tray', category: 'Surfaces',
    price: 95, emoji: '🪨',
    desc: 'Hand-cut from Italian travertine. Each piece is unique. Use as a catch-all or centrepiece.',
    badge: null,
    specs: { Material: 'Travertine', Dimensions: '30 × 20 cm', Weight: '1.4 kg', Origin: 'Italy' }
  },
  {
    id: 3, name: 'Linen Throw', category: 'Textiles',
    price: 155, emoji: '🧶',
    desc: 'Washed Belgian linen. Pre-softened for immediate comfort. Available in four natural tones.',
    badge: null,
    specs: { Material: '100% linen', Dimensions: '130 × 170 cm', Care: 'Machine wash cold', Origin: 'Belgium' }
  },
  {
    id: 4, name: 'Ceramic Carafe', category: 'Kitchen',
    price: 78, emoji: '🫙',
    desc: 'Wheel-thrown stoneware carafe with cork stopper. Keeps water cool for up to 6 hours.',
    badge: 'Bestseller',
    specs: { Material: 'Stoneware, cork', Capacity: '1.2 L', Dishwasher: 'No', Finish: 'Matte clay' }
  },
  {
    id: 5, name: 'Oak Side Table', category: 'Furniture',
    price: 420, emoji: '🪵',
    desc: 'Solid white oak with a hand-oiled finish. Mortise-and-tenon joinery. No hardware.',
    badge: null,
    specs: { Material: 'White oak', Dimensions: '45 × 45 × 52 cm', Weight: '8 kg', Finish: 'Natural oil' }
  },
  {
    id: 6, name: 'Brass Wall Hook', category: 'Storage',
    price: 38, emoji: '🔑',
    desc: 'Solid brass hook with a subtle arc. Develops a warm patina over time. Sold individually.',
    badge: null,
    specs: { Material: 'Solid brass', Projection: '7 cm', Load: 'Up to 5 kg', Fixing: 'Concealed screw' }
  },
  {
    id: 7, name: 'Washi Pendant', category: 'Lighting',
    price: 210, emoji: '🏮',
    desc: 'Hand-folded Japanese washi paper shade. Diffuses light beautifully. Cord adjustable.',
    badge: 'Limited',
    specs: { Material: 'Washi paper, steel', Diameter: '35 cm', Cord: '1.8 m adjustable', Bulb: 'E27 recommended' }
  },
  {
    id: 8, name: 'Merino Cushion', category: 'Textiles',
    price: 88, emoji: '🛋️',
    desc: 'Double-faced merino wool. Removable linen cover with invisible zip. Insert included.',
    badge: null,
    specs: { Material: 'Merino wool, linen', Dimensions: '50 × 50 cm', Fill: 'Duck feather', Care: 'Dry clean' }
  },
];

const CATEGORIES = ['All', ...new Set(PRODUCTS.map(p => p.category))];