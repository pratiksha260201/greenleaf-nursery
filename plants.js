/* ============================================================
   GREENLEAF NURSERY — Categories & Plant Varieties Catalog
   ============================================================ */

const NURSERY_INFO = {
  name: "GreenLeaf Nursery & Landscapes",
  tagline: "Healthy Field-Grown Plants, Saplings & Garden Care",
  phone: "+91 98765 43210",
  whatsapp: "919876543210",
  email: "hello@greenleafnursery.example",
  address: "Plot 14, Botanical Garden Road, Green Valley Sector 4",
  hours: "Open Daily · 8:00 AM – 7:00 PM"
};

const PLANT_CATEGORIES = [
  {
    id: "indoor",
    name: "Indoor Foliage",
    shortDesc: "Air-purifying low-light plants for homes & offices",
    image: "assets/images/indoor-plants.jpg",
    startingPrice: 140
  },
  {
    id: "flowering",
    name: "Flowering Plants",
    shortDesc: "Fragrant blooms for balconies, borders & courtyards",
    image: "assets/images/flowering-plants.jpg",
    startingPrice: 150
  },
  {
    id: "succulents",
    name: "Succulents & Cacti",
    shortDesc: "Drought-hardy desk & windowsill miniatures",
    image: "assets/images/succulents.jpg",
    startingPrice: 180
  },
  {
    id: "fruits",
    name: "Fruit Saplings",
    shortDesc: "Grafted high-yield fruit trees for terrace & farm",
    image: "assets/images/fruit-trees.jpg",
    startingPrice: 220
  },
  {
    id: "outdoor",
    name: "Palms & Hedges",
    shortDesc: "Evergreen screening, palms & landscape specimens",
    image: "assets/images/outdoor-shrubs.jpg",
    startingPrice: 180
  },
  {
    id: "herbs",
    name: "Herbs & Medicinal",
    shortDesc: "Aromatic kitchen herbs & traditional healing greens",
    image: "assets/images/herbs-medicinal.jpg",
    startingPrice: 90
  }
];

const PLANTS_CATALOG = [
  // 1. INDOOR FOLIAGE
  {
    id: "monstera-deliciosa",
    category: "indoor",
    name: "Monstera Deliciosa",
    botanical: "Swiss Cheese Plant",
    image: "assets/images/indoor-plants.jpg",
    sunlight: "Bright Indirect",
    water: "Once a week",
    placement: "Indoor",
    stock: "In Stock",
    badge: "Bestseller",
    variants: [
      { label: '6" Nursery Pot', priceInr: 450 },
      { label: '10" Ceramic Pot', priceInr: 850 }
    ],
    description: "Iconic split-leaf tropical climber grown in rich coco-perlite mix. Thrives in living rooms near curtained windows."
  },
  {
    id: "snake-plant",
    category: "indoor",
    name: "Snake Plant",
    botanical: "Sansevieria Laurentii",
    image: "assets/images/indoor-plants.jpg",
    sunlight: "Low to Bright Light",
    water: "Every 10–12 days",
    placement: "Indoor",
    stock: "In Stock",
    badge: "Air Purifier",
    variants: [
      { label: '5" Grow Bag', priceInr: 220 },
      { label: '8" Terracotta Pot', priceInr: 390 }
    ],
    description: "Nearly indestructible upright variegated blades that release oxygen at night—ideal for bedrooms and workspaces."
  },
  {
    id: "golden-pothos",
    category: "indoor",
    name: "Golden Money Plant",
    botanical: "Epipremnum Aureum",
    image: "assets/images/indoor-plants.jpg",
    sunlight: "Indirect / Shade",
    water: "Twice a week",
    placement: "Indoor",
    stock: "In Stock",
    badge: "Easy Care",
    variants: [
      { label: '5" Hanging Pot', priceInr: 140 },
      { label: "Moss Stick (2.5 ft)", priceInr: 290 }
    ],
    description: "Fast-trailing heart-shaped foliage with golden marbling. Great for hanging baskets, bookshelves, and moss poles."
  },
  {
    id: "peace-lily",
    category: "indoor",
    name: "Peace Lily",
    botanical: "Spathiphyllum Wallisii",
    image: "assets/images/indoor-plants.jpg",
    sunlight: "Filtered Shade",
    water: "2–3 times a week",
    placement: "Indoor",
    stock: "In Stock",
    badge: "Blooming Indoor",
    variants: [
      { label: '6" Nursery Pot', priceInr: 290 },
      { label: '8" Planter Pot', priceInr: 480 }
    ],
    description: "Glossy dark green leaves crowned with graceful white spathes. Signals clearly when thirsty and purifies indoor air."
  },

  // 2. FLOWERING PLANTS
  {
    id: "english-rose",
    category: "flowering",
    name: "Grafted English Rose",
    botanical: "Rosa × Hybrida (Assorted)",
    image: "assets/images/flowering-plants.jpg",
    sunlight: "Full Sun (5+ hrs)",
    water: "Every 2 days",
    placement: "Outdoor",
    stock: "In Stock",
    badge: "Fragrant",
    variants: [
      { label: '7" Grow Bag', priceInr: 180 },
      { label: '10" Clay Pot', priceInr: 340 }
    ],
    description: "Available in crimson, apricot, blush pink, and ivory. Hardy grafted rootstock for continuous multi-petal blooms."
  },
  {
    id: "bougainvillea",
    category: "flowering",
    name: "Bougainvillea Multi-Bloom",
    botanical: "Bougainvillea Spectabilis",
    image: "assets/images/flowering-plants.jpg",
    sunlight: "Full Sun",
    water: "Moderate (3 days)",
    placement: "Outdoor",
    stock: "In Stock",
    badge: "Sun Lover",
    variants: [
      { label: '8" Grow Bag', priceInr: 240 },
      { label: '12" Bushy Specimen', priceInr: 520 }
    ],
    description: "Vibrant papery magenta and sunset-orange bracts that explode with color across gates, pergolas, and sunny balconies."
  },
  {
    id: "hybrid-hibiscus",
    category: "flowering",
    name: "Hybrid Hibiscus (Gudhal)",
    botanical: "Hibiscus Rosa-Sinensis",
    image: "assets/images/flowering-plants.jpg",
    sunlight: "Full Morning Sun",
    water: "Daily in summer",
    placement: "Outdoor",
    stock: "In Stock",
    badge: "Popular",
    variants: [
      { label: '6" Nursery Bag', priceInr: 160 },
      { label: '10" Potted Bush', priceInr: 310 }
    ],
    description: "Large trumpet blossoms in scarlet, peach, and yellow varieties. Blooms year-round in sunny courtyards."
  },
  {
    id: "arabian-jasmine",
    category: "flowering",
    name: "Mogra / Arabian Jasmine",
    botanical: "Jasminum Sambac",
    image: "assets/images/flowering-plants.jpg",
    sunlight: "Full to Partial Sun",
    water: "Every 2 days",
    placement: "Outdoor",
    stock: "In Stock",
    badge: "Sweet Scent",
    variants: [
      { label: '6" Grow Bag', priceInr: 150 },
      { label: '10" Clay Pot', priceInr: 280 }
    ],
    description: "Beloved evening-scented white blossoms that perfume entire terraces from spring through monsoon."
  },

  // 3. SUCCULENTS & CACTI
  {
    id: "echeveria-elegans",
    category: "succulents",
    name: "Echeveria Rose Succulent",
    botanical: "Echeveria Elegans",
    image: "assets/images/succulents.jpg",
    sunlight: "Bright Window",
    water: "Once in 10 days",
    placement: "Indoor",
    stock: "In Stock",
    badge: "Desk Favorite",
    variants: [
      { label: '3.5" Terracotta', priceInr: 180 },
      { label: '5" Ceramic Bowl', priceInr: 310 }
    ],
    description: "Sculpted powdery-blue lotus rosettes accented with coral tips in bright light. Ideal for sunny desks and gift hampers."
  },
  {
    id: "jade-plant",
    category: "succulents",
    name: "Lucky Jade Plant",
    botanical: "Crassula Ovata",
    image: "assets/images/succulents.jpg",
    sunlight: "Bright Indirect / Sun",
    water: "Once a week",
    placement: "Indoor",
    stock: "In Stock",
    badge: "Gifting Hit",
    variants: [
      { label: '4" Nursery Pot', priceInr: 190 },
      { label: '6" Bonsai Look', priceInr: 380 }
    ],
    description: "Thick woody stems and plump emerald leaves prized as a symbol of prosperity. Easy to prune into miniature bonsai."
  },
  {
    id: "haworthia-zebra",
    category: "succulents",
    name: "Zebra Haworthia",
    botanical: "Haworthiopsis Attenuata",
    image: "assets/images/succulents.jpg",
    sunlight: "Medium Indoor Light",
    water: "Every 12 days",
    placement: "Indoor",
    stock: "In Stock",
    badge: "Pet Friendly",
    variants: [
      { label: '3.5" Clay Pot', priceInr: 210 },
      { label: '5" Textured Pot', priceInr: 340 }
    ],
    description: "Compact architectural rosettes striped with raised white bands. Handles indoor shade better than most succulents."
  },
  {
    id: "golden-barrel-cactus",
    category: "succulents",
    name: "Golden Barrel Cactus",
    botanical: "Echinocactus Grusonii",
    image: "assets/images/succulents.jpg",
    sunlight: "Full Sun / Sill",
    water: "Every 2–3 weeks",
    placement: "Outdoor",
    stock: "Limited Stock",
    badge: "Collector",
    variants: [
      { label: '4" Clay Pot', priceInr: 280 },
      { label: '7" Specimen Pot', priceInr: 560 }
    ],
    description: "Spherical ribbed cactus crowned with golden spines. Striking focal piece for rock gardens and sunny patios."
  },

  // 4. FRUIT SAPLINGS
  {
    id: "kesar-mango",
    category: "fruits",
    name: "Grafted Kesar Mango",
    botanical: "Mangifera Indica (Grafted)",
    image: "assets/images/fruit-trees.jpg",
    sunlight: "Full Sun",
    water: "2–3 times a week",
    placement: "Outdoor",
    stock: "In Stock",
    badge: "Early Fruiting",
    variants: [
      { label: "3 ft Nursery Bag", priceInr: 350 },
      { label: "5 ft Mature Sapling", priceInr: 680 }
    ],
    description: "True-to-type grafted sapling ready to bear aromatic saffron-pulp mangoes in 2–3 seasons. Suitable for large drums or soil."
  },
  {
    id: "kagzi-lemon",
    category: "fruits",
    name: "All-Season Kagzi Lemon",
    botanical: "Citrus Aurantifolia",
    image: "assets/images/fruit-trees.jpg",
    sunlight: "Full Sun",
    water: "Every 2 days",
    placement: "Outdoor",
    stock: "In Stock",
    badge: "Terrace Ready",
    variants: [
      { label: "2.5 ft Grow Bag", priceInr: 220 },
      { label: '14" Fruiting Drum', priceInr: 490 }
    ],
    description: "Thin-skinned juicy lemons year-round. Dwarf grafted habit thrives in 16-inch terrace containers."
  },
  {
    id: "thai-pink-guava",
    category: "fruits",
    name: "Thai Pink Guava",
    botanical: "Psidium Guajava",
    image: "assets/images/fruit-trees.jpg",
    sunlight: "Full Sun",
    water: "Every 2–3 days",
    placement: "Outdoor",
    stock: "In Stock",
    badge: "Sweet Harvest",
    variants: [
      { label: "3 ft Grow Bag", priceInr: 240 },
      { label: "4.5 ft Potted Tree", priceInr: 460 }
    ],
    description: "Crisp, fragrant pink-fleshed guavas with minimal seeds. Begins flowering within the first year of planting."
  },
  {
    id: "bhagwa-pomegranate",
    category: "fruits",
    name: "Bhagwa Pomegranate",
    botanical: "Punica Granatum",
    image: "assets/images/fruit-trees.jpg",
    sunlight: "Full Sun",
    water: "Every 3 days",
    placement: "Outdoor",
    stock: "In Stock",
    badge: "Hardy Tree",
    variants: [
      { label: "2.5 ft Grow Bag", priceInr: 230 },
      { label: "4 ft Potted Tree", priceInr: 430 }
    ],
    description: "Ornamental scarlet blossoms followed by deep-red sweet arils. Drought-tolerant once established in garden beds."
  },

  // 5. PALMS & HEDGES
  {
    id: "areca-palm",
    category: "outdoor",
    name: "Areca Butterfly Palm",
    botanical: "Dypsis Lutescens",
    image: "assets/images/outdoor-shrubs.jpg",
    sunlight: "Bright Indirect / Sun",
    water: "2–3 times a week",
    placement: "Indoor / Patio",
    stock: "In Stock",
    badge: "Bestseller",
    variants: [
      { label: "3 ft Clump Bag", priceInr: 320 },
      { label: "5 ft Patio Specimen", priceInr: 690 }
    ],
    description: "Feathery golden-green fronds that create lush tropical privacy on patios, entryways, and bright living rooms."
  },
  {
    id: "golden-bamboo",
    category: "outdoor",
    name: "Golden Hedge Bamboo",
    botanical: "Bambusa Vulgaris",
    image: "assets/images/outdoor-shrubs.jpg",
    sunlight: "Full to Partial Sun",
    water: "Every 2 days",
    placement: "Outdoor",
    stock: "In Stock",
    badge: "Privacy Screen",
    variants: [
      { label: "4 ft Nursery Clump", priceInr: 390 },
      { label: "6 ft Boundary Clump", priceInr: 740 }
    ],
    description: "Dense clumping bamboo with warm yellow canes—popular for boundary walls, courtyard corners, and noise buffering."
  },
  {
    id: "foxtail-palm",
    category: "outdoor",
    name: "Foxtail Landscape Palm",
    botanical: "Wodyetia Bifurcata",
    image: "assets/images/outdoor-shrubs.jpg",
    sunlight: "Full Sun",
    water: "Twice a week",
    placement: "Outdoor",
    stock: "In Stock",
    badge: "Avenue Tree",
    variants: [
      { label: "4 ft Young Palm", priceInr: 550 },
      { label: "7 ft Driveway Size", priceInr: 1250 }
    ],
    description: "Self-cleaning smooth grey trunk topped with bottlebrush-like plumose fronds. Top choice for driveways and lawns."
  },
  {
    id: "ficus-panda-hedge",
    category: "outdoor",
    name: "Ficus Panda Border Shrub",
    botanical: "Ficus Microcarpa",
    image: "assets/images/outdoor-shrubs.jpg",
    sunlight: "Full Sun",
    water: "Every 2 days",
    placement: "Outdoor",
    stock: "In Stock",
    badge: "Bulk Available",
    variants: [
      { label: "1.5 ft Hedge Bag", priceInr: 180 },
      { label: "3 ft Topiary Bush", priceInr: 360 }
    ],
    description: "Compact lime-green foliage that clips cleanly into borders, geometric hedges, and driveway edgings."
  },

  // 6. HERBS & MEDICINAL
  {
    id: "tulsi-holy-basil",
    category: "herbs",
    name: "Rama & Krishna Tulsi",
    botanical: "Ocimum Tenuiflorum",
    image: "assets/images/herbs-medicinal.jpg",
    sunlight: "Morning Sun (4+ hrs)",
    water: "Daily",
    placement: "Outdoor / Sill",
    stock: "In Stock",
    badge: "Sacred Herb",
    variants: [
      { label: '5" Grow Bag', priceInr: 90 },
      { label: '8" Clay Pot', priceInr: 170 }
    ],
    description: "Aromatic household essential with spicy clove-scented leaves for herbal teas, wellness, and courtyard planters."
  },
  {
    id: "aloe-vera",
    category: "herbs",
    name: "Medicinal Aloe Vera",
    botanical: "Aloe Barbadensis Miller",
    image: "assets/images/herbs-medicinal.jpg",
    sunlight: "Bright Sun / Sill",
    water: "Once a week",
    placement: "Indoor / Balcony",
    stock: "In Stock",
    badge: "Low Maintenance",
    variants: [
      { label: '5" Nursery Pot', priceInr: 120 },
      { label: '8" Terracotta Pot', priceInr: 230 }
    ],
    description: "Thick gel-rich soothing leaves grown organically without chemical sprays. Multiplies readily with pups."
  },
  {
    id: "rosemary-mint-herb",
    category: "herbs",
    name: "Culinary Rosemary & Mint",
    botanical: "Salvia Rosmarinus",
    image: "assets/images/herbs-medicinal.jpg",
    sunlight: "Bright Sun",
    water: "Every 2–3 days",
    placement: "Balcony / Kitchen",
    stock: "In Stock",
    badge: "Kitchen Herb",
    variants: [
      { label: '5" Herb Pot', priceInr: 170 },
      { label: "2-Plant Herb Duo", priceInr: 310 }
    ],
    description: "Fragrant needle leaves packed with essential oils for roasting, infusions, and kitchen windowsill gardening."
  },
  {
    id: "english-lavender",
    category: "herbs",
    name: "Fragrant Lavender",
    botanical: "Lavandula Angustifolia",
    image: "assets/images/herbs-medicinal.jpg",
    sunlight: "Full Sun",
    water: "Moderate (3 days)",
    placement: "Outdoor / Balcony",
    stock: "In Stock",
    badge: "Pollinator",
    variants: [
      { label: '5" Grow Bag', priceInr: 260 },
      { label: '8" Clay Pot', priceInr: 440 }
    ],
    description: "Silvery-green aromatic foliage crowned with calming violet flower spikes that attract butterflies and bees."
  }
];
