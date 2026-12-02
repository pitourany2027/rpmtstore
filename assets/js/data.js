/**
 * RPMT-STORE Product Catalog Data
 * Clean, structured e-commerce product dataset with local studio imagery.
 */
window.RPMT_STORE_PRODUCTS = [
  {
    id: 1,
    slug: 'sky-oxford-button-down',
    name: 'Sky Oxford Button-Down Shirt',
    category: 'Shirts',
    price: 68.00,
    originalPrice: 85.00,
    badge: 'Best Seller',
    rating: 4.9,
    reviewCount: 124,
    featured: true,
    inStock: true,
    image: 'assets/images/product-oxford-shirt.jpg',
    gallery: [
      'assets/images/product-oxford-shirt.jpg',
      'assets/images/product-linen-shirt.jpg',
      'assets/images/hero-collection.jpg'
    ],
    colors: [
      { name: 'Sky Blue', hex: '#7DD3FC' },
      { name: 'Crisp White', hex: '#F8FAFC' },
      { name: 'Navy', hex: '#1E3A8A' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    shortDescription: 'Breathable 100% organic cotton Oxford weave tailored for an effortless everyday silhouette.',
    description: 'Crafted from long-staple organic cotton, our Sky Oxford Button-Down balances crisp structure with lived-in softness. Pre-washed for minimal shrinkage and finished with mother-of-pearl buttons and a relaxed chest pocket.',
    material: '100% Organic Cotton Oxford (165 GSM)',
    care: 'Machine wash cold with similar colors. Hang dry or tumble dry low. Warm iron if needed.',
    fit: 'Tailored Regular Fit. Model is 6\'1" wearing size M.'
  },
  {
    id: 2,
    slug: 'indigo-selvedge-denim-jacket',
    name: 'Indigo Selvedge Denim Jacket',
    category: 'Outerwear',
    price: 138.00,
    originalPrice: null,
    badge: 'New Arrival',
    rating: 4.8,
    reviewCount: 86,
    featured: true,
    inStock: true,
    image: 'assets/images/product-denim-jacket.jpg',
    gallery: [
      'assets/images/product-denim-jacket.jpg',
      'assets/images/hero-collection.jpg',
      'assets/images/product-oxford-shirt.jpg'
    ],
    colors: [
      { name: 'Deep Indigo', hex: '#1E3A8A' },
      { name: 'Washed Slate', hex: '#475569' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    shortDescription: 'Structured 13oz Japanese-inspired indigo denim jacket with custom matte hardware.',
    description: 'Built to age gracefully with every wear, this modern trucker jacket pairs heavyweight 13oz cotton denim with reinforced felled seams, twin chest flap pockets, and discreet side welt pockets.',
    material: '100% Cotton Indigo Denim (13 oz)',
    care: 'Spot clean or wash cold inside-out sparingly. Line dry away from direct heat.',
    fit: 'Structured Classic Fit with slight room for layering.'
  },
  {
    id: 3,
    slug: 'cobalt-merino-crewneck',
    name: 'Cobalt Merino Crewneck Sweater',
    category: 'Knitwear',
    price: 96.00,
    originalPrice: 115.00,
    badge: 'Limited',
    rating: 4.9,
    reviewCount: 64,
    featured: true,
    inStock: true,
    image: 'assets/images/product-knit-sweater.jpg',
    gallery: [
      'assets/images/product-knit-sweater.jpg',
      'assets/images/product-hoodie.jpg',
      'assets/images/hero-collection.jpg'
    ],
    colors: [
      { name: 'Cobalt Blue', hex: '#2563EB' },
      { name: 'Midnight Navy', hex: '#0F172A' },
      { name: 'Heather Gray', hex: '#94A3B8' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    shortDescription: 'Ultra-fine 19.5-micron merino wool knit offering lightweight warmth and zero itch.',
    description: 'Knitted on fine-gauge Italian machines from ethically sourced merino wool, the Cobalt Merino Crewneck regulates temperature year-round. Ribbed collar, cuffs, and hem hold their shape effortlessly.',
    material: '100% Extra-Fine Australian Merino Wool',
    care: 'Hand wash cold with wool detergent or dry clean. Reshape and dry flat.',
    fit: 'Modern Slim-Regular Fit.'
  },
  {
    id: 4,
    slug: 'slate-navy-heavyweight-hoodie',
    name: 'Slate Navy Heavyweight Hoodie',
    category: 'Knitwear',
    price: 84.00,
    originalPrice: null,
    badge: 'Essential',
    rating: 4.7,
    reviewCount: 152,
    featured: true,
    inStock: true,
    image: 'assets/images/product-hoodie.jpg',
    gallery: [
      'assets/images/product-hoodie.jpg',
      'assets/images/product-tee.jpg',
      'assets/images/product-chinos.jpg'
    ],
    colors: [
      { name: 'Slate Navy', hex: '#1E293B' },
      { name: 'Ocean Blue', hex: '#0284C7' },
      { name: 'Charcoal', hex: '#334155' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    shortDescription: '460 GSM brushed French terry hoodie with a double-lined hood and clean drop shoulder.',
    description: 'Designed for elevated off-duty comfort, our Heavyweight Hoodie uses dense 460 GSM combed cotton French terry. Features zero visible drawstrings for a clean, architectural neckline.',
    material: '100% Combed Ring-Spun Cotton (460 GSM)',
    care: 'Machine wash cold gentle cycle. Do not bleach. Dry flat or tumble low.',
    fit: 'Relaxed Boxy Fit.'
  },
  {
    id: 5,
    slug: 'midnight-tailored-chinos',
    name: 'Midnight Tailored Chino Trousers',
    category: 'Trousers',
    price: 88.00,
    originalPrice: null,
    badge: null,
    rating: 4.8,
    reviewCount: 93,
    featured: false,
    inStock: true,
    image: 'assets/images/product-chinos.jpg',
    gallery: [
      'assets/images/product-chinos.jpg',
      'assets/images/product-oxford-shirt.jpg',
      'assets/images/hero-collection.jpg'
    ],
    colors: [
      { name: 'Midnight Blue', hex: '#172554' },
      { name: 'Sandstone', hex: '#D6D3D1' },
      { name: 'Obsidian', hex: '#18181B' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    shortDescription: 'Stretch cotton-twill tapered trousers engineered for crisp office-to-weekend wear.',
    description: 'Cut with a clean tapered leg and 2% comfort elastane, these Midnight Tailored Chinos move naturally without bagging at the knees. Finished with horn-style buttons and concealed zip security pocket.',
    material: '98% Organic Cotton Twill, 2% Elastane',
    care: 'Machine wash cold inside out. Tumble dry low. Warm iron.',
    fit: 'Tapered Slim Fit.'
  },
  {
    id: 6,
    slug: 'powder-blue-linen-camp-shirt',
    name: 'Powder Blue Linen Camp Shirt',
    category: 'Shirts',
    price: 74.00,
    originalPrice: 90.00,
    badge: 'Summer Edit',
    rating: 4.8,
    reviewCount: 47,
    featured: false,
    inStock: true,
    image: 'assets/images/product-linen-shirt.jpg',
    gallery: [
      'assets/images/product-linen-shirt.jpg',
      'assets/images/product-oxford-shirt.jpg',
      'assets/images/product-chinos.jpg'
    ],
    colors: [
      { name: 'Powder Blue', hex: '#93C5FD' },
      { name: 'Ivory', hex: '#F8FAFC' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    shortDescription: 'Airy Normandy flax linen shirt featuring a relaxed open camp collar and straight hem.',
    description: 'Woven from long-fiber European flax, this camp-collar shirt delivers superior airflow and natural drape. Garment-washed for softness straight out of the box.',
    material: '100% European Flax Linen (145 GSM)',
    care: 'Machine wash cold gentle. Hang dry; steam lightly while damp.',
    fit: 'Relaxed Easy Fit.'
  },
  {
    id: 7,
    slug: 'essential-heavyweight-tee',
    name: 'Essential Heavyweight Cotton Tee',
    category: 'T-Shirts',
    price: 38.00,
    originalPrice: null,
    badge: 'Core Staple',
    rating: 4.9,
    reviewCount: 215,
    featured: false,
    inStock: true,
    image: 'assets/images/product-tee.jpg',
    gallery: [
      'assets/images/product-tee.jpg',
      'assets/images/product-denim-jacket.jpg',
      'assets/images/hero-collection.jpg'
    ],
    colors: [
      { name: 'Optic White / Navy', hex: '#F8FAFC' },
      { name: 'Royal Blue', hex: '#2563EB' },
      { name: 'Deep Navy', hex: '#0F172A' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    shortDescription: '260 GSM organic jersey tee with a structured high-rib neckline and subtle contrast trim.',
    description: 'The foundation of a modern wardrobe. Knit from dense 260 GSM organic cotton jersey, it drapes cleanly over the shoulders without clinging and maintains a crisp collar wash after wash.',
    material: '100% Organic Cotton Jersey (260 GSM)',
    care: 'Machine wash cold. Tumble dry low.',
    fit: 'Relaxed Modern Fit.'
  },
  {
    id: 8,
    slug: 'atelier-cobalt-overshirt',
    name: 'Atelier Cobalt Twill Overshirt',
    category: 'Outerwear',
    price: 112.00,
    originalPrice: 130.00,
    badge: 'Editor Pick',
    rating: 4.9,
    reviewCount: 78,
    featured: false,
    inStock: true,
    image: 'assets/images/hero-collection.jpg',
    gallery: [
      'assets/images/hero-collection.jpg',
      'assets/images/product-denim-jacket.jpg',
      'assets/images/product-chinos.jpg'
    ],
    colors: [
      { name: 'Cobalt Navy', hex: '#1D4ED8' },
      { name: 'Slate', hex: '#334155' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    shortDescription: 'Versatile mid-weight brushed twill overshirt bridging the gap between shirt and jacket.',
    description: 'Cut for effortless layering over tees or fine knits, the Atelier Overshirt is tailored from tightly woven brushed cotton twill with clean welt pockets and tonal corozo buttons.',
    material: '100% Brushed Cotton Twill (310 GSM)',
    care: 'Machine wash cold gentle cycle. Hang dry.',
    fit: 'Layering Regular Fit.'
  }
];
