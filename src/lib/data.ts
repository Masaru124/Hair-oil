/**
 * Mock data for products, ingredients, testimonials, and blog posts
 */

/**
 * Product interface
 */
export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  ingredients: string[];
  benefits: string[];
  usage: string;
  size: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  isNew?: boolean;
  isBestSeller?: boolean;
  category: string;
}

/**
 * Product data
 */
export const products: Product[] = [
  {
    id: "1",
    name: "Revive & Strengthen Hair Oil",
    tagline: "Restore vitality to damaged strands",
    description:
      "A luxurious blend of argan, jojoba, and sweet almond oils enriched with vitamins E and B5. This deeply nourishing treatment repairs damaged hair, reduces breakage, and promotes healthy growth.",
    price: 48,
    originalPrice: 65,
    image: "/images/hero-product.png",
    images: ["/images/hero-product.png", "/images/product-detail.png"],
    ingredients: [
      "Argan Oil",
      "Jojoba Oil",
      "Sweet Almond Oil",
      "Vitamin E",
      "Biotin",
    ],
    benefits: [
      "Repairs damaged hair",
      "Reduces breakage",
      "Promotes growth",
      "Adds shine",
    ],
    usage:
      "Apply 3-5 drops to damp or dry hair, focusing on ends. Leave in for optimal results.",
    size: "50ml / 1.7 fl oz",
    rating: 4.9,
    reviews: 234,
    inStock: true,
    isBestSeller: true,
    category: "repair",
  },
  {
    id: "2",
    name: "Growth & Volumize Elixir",
    tagline: "Thicken and fortify fine hair",
    description:
      "Infused with rosemary, peppermint, and castor oil to stimulate hair follicles and promote thicker, fuller hair. Perfect for those seeking natural volume enhancement.",
    price: 52,
    image: "/images/hero-product.png",
    images: ["/images/hero-product.png"],
    ingredients: [
      "Rosemary Oil",
      "Peppermint Oil",
      "Castor Oil",
      "Biotin",
      "Caffeine",
    ],
    benefits: [
      "Stimulates growth",
      "Adds volume",
      "Fortifies roots",
      "Improves scalp health",
    ],
    usage: "Massage into scalp daily. Can be used on wet or dry hair.",
    size: "50ml / 1.7 fl oz",
    rating: 4.8,
    reviews: 189,
    inStock: true,
    isNew: true,
    category: "growth",
  },
  {
    id: "3",
    name: "Hydration & Glow Serum",
    tagline: "Instant shine and moisture boost",
    description:
      "A lightweight, fast-absorbing serum that delivers intense hydration and luminous shine without weighing hair down. Ideal for frizzy or dull hair.",
    price: 42,
    image: "/images/hero-product.png",
    images: ["/images/hero-product.png"],
    ingredients: ["Rosehip Oil", "Marula Oil", "Hyaluronic Acid", "Vitamin C"],
    benefits: [
      "Instant shine",
      "Hydrates deeply",
      "Tames frizz",
      "Lightweight",
    ],
    usage: "Apply 2-3 drops to mid-lengths and ends of towel-dried hair.",
    size: "30ml / 1 fl oz",
    rating: 4.7,
    reviews: 156,
    inStock: true,
    category: "hydration",
  },
  {
    id: "4",
    name: "Scalp Soothing Blend",
    tagline: "Calm and balance your scalp",
    description:
      "A therapeutic blend designed to soothe irritated scalps, reduce dandruff, and maintain a healthy scalp environment for optimal hair growth.",
    price: 38,
    image: "/images/hero-product.png",
    images: ["/images/hero-product.png"],
    ingredients: ["Tea Tree Oil", "Lavender Oil", "Chamomile", "Aloe Vera"],
    benefits: [
      "Soothes scalp",
      "Reduces flakiness",
      "Balances oil",
      "Calms irritation",
    ],
    usage:
      "Part hair and apply directly to scalp. Leave on for 15 minutes before shampooing.",
    size: "50ml / 1.7 fl oz",
    rating: 4.9,
    reviews: 312,
    inStock: true,
    isBestSeller: true,
    category: "scalp",
  },
];

/**
 * Ingredient interface
 */
export interface Ingredient {
  id: string;
  name: string;
  scientificName: string;
  description: string;
  benefits: string[];
  origin: string;
  image?: string;
}

/**
 * Ingredients data
 */
export const ingredients: Ingredient[] = [
  {
    id: "1",
    name: "Argan Oil",
    scientificName: "Argania spinosa",
    description:
      'Known as "liquid gold," argan oil is rich in fatty acids and vitamin E, providing intense nourishment and protection for hair.',
    benefits: [
      "Deeply moisturizes",
      "Adds shine",
      "Reduces frizz",
      "Protects from heat",
    ],
    origin: "Morocco",
  },
  {
    id: "2",
    name: "Jojoba Oil",
    scientificName: "Simmondsia chinensis",
    description:
      "A natural emollient that closely resembles human sebum, jojoba oil balances oil production and nourishes without greasiness.",
    benefits: ["Balances oil", "Moisturizes", "Non-greasy", "Scalp health"],
    origin: "Arizona, USA",
  },
  {
    id: "3",
    name: "Rosemary Oil",
    scientificName: "Rosmarinus officinalis",
    description:
      "An aromatic herb known for stimulating hair follicles and promoting circulation to the scalp for healthier hair growth.",
    benefits: [
      "Stimulates growth",
      "Improves circulation",
      "Adds thickness",
      "Antimicrobial",
    ],
    origin: "Mediterranean",
  },
  {
    id: "4",
    name: "Sweet Almond Oil",
    scientificName: "Prunus amygdalus dulcis",
    description:
      "A lightweight oil rich in vitamins A, B, and E that softens hair and adds natural luster without heaviness.",
    benefits: ["Softens hair", "Adds luster", "Lightweight", "Vitamin rich"],
    origin: "California, USA",
  },
  {
    id: "5",
    name: "Castor Oil",
    scientificName: "Ricinus communis",
    description:
      "A thick, nutrient-dense oil packed with ricinoleic acid that strengthens hair strands and promotes thicker growth.",
    benefits: [
      "Strengthens",
      "Promotes growth",
      "Thickens hair",
      "Nourishes roots",
    ],
    origin: "India",
  },
  {
    id: "6",
    name: "Marula Oil",
    scientificName: "Sclerocarya birrea",
    description:
      "African treasure rich in antioxidants and essential fatty acids that protect and hydrate hair from environmental damage.",
    benefits: ["Antioxidant", "Protects", "Hydrates", "Softens"],
    origin: "Southern Africa",
  },
];

/**
 * Testimonial interface
 */
export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  content: string;
  productUsed?: string;
}

/**
 * Testimonials data
 */
export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Sarah Mitchell",
    role: "Wellness Influencer",
    avatar: "",
    rating: 5,
    content:
      "I've tried countless hair oils, but nothing compares to this. My hair has never been softer or more vibrant. It's truly a luxurious ritual.",
    productUsed: "Revive & Strengthen Hair Oil",
  },
  {
    id: "2",
    name: "Emma Thompson",
    role: "Professional Stylist",
    avatar: "",
    rating: 5,
    content:
      "As a hairstylist, I'm very particular about what I recommend. This oil delivers professional-grade results while being completely natural.",
    productUsed: "Hydration & Glow Serum",
  },
  {
    id: "3",
    name: "Olivia Chen",
    role: "Beauty Editor",
    avatar: "",
    rating: 5,
    content:
      "The packaging, the scent, the results - everything about this brand screams luxury. My clients are always asking what I'm using.",
    productUsed: "Growth & Volumize Elixir",
  },
  {
    id: "4",
    name: "Victoria Hayes",
    role: "Yoga Instructor",
    avatar: "",
    rating: 5,
    content:
      "Using this oil has become part of my self-care ritual. The aromatherapy benefits are an added bonus to the incredible hair results.",
    productUsed: "Scalp Soothing Blend",
  },
];

/**
 * Blog post interface
 */
export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  image: string;
  category: string;
  readTime: string;
}

/**
 * Blog posts data
 */
export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "The Ancient Art of Oil Pulling for Hair",
    excerpt:
      "Discover the centuries-old tradition of using natural oils for hair care and how modern science validates these ancient practices.",
    content:
      "Oil pulling has been used for centuries in Ayurvedic traditions...",
    author: "Dr. Maya Patel",
    date: "January 15, 2024",
    image: "/images/bg.png",
    category: "Wellness",
    readTime: "8 min read",
  },
  {
    id: "2",
    title: "5 Ingredients Your Hair Oil Actually Needs",
    excerpt:
      "Cut through the marketing noise and learn which ingredients truly deliver results for your hair type.",
    content: "Not all oil ingredients are created equal...",
    author: "Emma Thompson",
    date: "January 10, 2024",
    image: "/images/bg.png",
    category: "Ingredients",
    readTime: "6 min read",
  },
  {
    id: "3",
    title: "Creating Your Evening Hair Care Ritual",
    excerpt:
      "Transform your nightly routine into a spa-like experience with these simple steps for healthier hair.",
    content: "Your hair does most of its healing while you sleep...",
    author: "Sarah Mitchell",
    date: "January 5, 2024",
    image: "/images/bg.png",
    category: "Rituals",
    readTime: "5 min read",
  },
];

/**
 * Feature interface
 */
export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
}

/**
 * Features data
 */
export const features: Feature[] = [
  {
    id: "1",
    title: "100% Organic & Natural",
    description:
      "Every ingredient is sourced from certified organic farms with no synthetic additives or harmful chemicals.",
    icon: "leaf",
  },
  {
    id: "2",
    title: "Cruelty-Free",
    description:
      "We never test on animals. Our products are certified cruelty-free by Leaping Bunny.",
    icon: "heart",
  },
  {
    id: "3",
    title: "Sustainably Sourced",
    description:
      "Our ingredients are ethically harvested, supporting local communities and protecting the environment.",
    icon: "globe",
  },
  {
    id: "4",
    title: "Scientifically Backed",
    description:
      "Every formula is developed by expert formulators and tested for efficacy and safety.",
    icon: "sparkles",
  },
];

/**
 * How it works step interface
 */
export interface HowItWorksStep {
  id: string;
  title: string;
  description: string;
  duration: string;
  image?: string;
}

/**
 * How it works data
 */
export const howItWorksSteps: HowItWorksStep[] = [
  {
    id: "1",
    title: "Prepare Your Hair",
    description:
      "Start with clean, towel-dried hair. Warm 3-5 drops of oil between your palms to activate the ingredients.",
    duration: "2 minutes",
  },
  {
    id: "2",
    title: "Apply & Massage",
    description:
      "Distribute the oil through mid-lengths to ends. Massage your scalp in circular motions to stimulate circulation.",
    duration: "3-5 minutes",
  },
  {
    id: "3",
    title: "Leave & Absorb",
    description:
      "For best results, leave the oil on for at least 30 minutes or overnight for deep treatment.",
    duration: "30+ minutes",
  },
  {
    id: "4",
    title: "Rinse & Reveal",
    description:
      "Shampoo as normal and style as desired. Notice softer, shinier, more manageable hair.",
    duration: "5 minutes",
  },
];
