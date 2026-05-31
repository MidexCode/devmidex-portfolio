// ─── Pricing Plans ────────────────────────────────────────────────────────────
// Update prices here whenever you want to change them.

const pricing = [
  {
    emoji: '🟢',
    name: 'Landing Page',
    priceFrom: '₦120,000',
    priceTo: '₦150,000',
    popular: false,
    cta: 'Order Now',
    features: [
      'Responsive design (mobile + desktop)',
      'Modern UI/UX design',
      'Contact form integration',
      'Basic SEO optimization',
      'Fast performance',
      '1–2 section animations',
      'Domain & hosting setup (1 year)',
    ],
  },
  {
    emoji: '🔵',
    name: 'Corporate',
    priceFrom: '₦250,000',
    priceTo: '₦400,000',
    popular: false,
    cta: 'Order Now',
    features: [
      'Up to 5 pages',
      'Responsive design',
      'Business email setup',
      'Contact forms + SEO',
      'Clean UI/UX design',
      'Basic admin/content editing',
      'Domain & hosting setup (1 year)',
    ],
  },
  {
    emoji: '🔴',
    name: 'E-Commerce',
    priceFrom: '₦400,000',
    priceTo: '₦550,000',
    popular: true,
    cta: 'Order Now',
    features: [
      'Full online store setup',
      'Up to 50–100 products',
      'Paystack/Flutterwave integration',
      'Cart & checkout system',
      'Admin dashboard',
      'SEO + Analytics',
      '1 month support',
      'Domain & hosting setup (1 year)',
    ],
  },
  {
    emoji: '⚫',
    name: 'Mobile App',
    priceFrom: '₦500,000',
    priceTo: '₦1,000,000+',
    popular: false,
    cta: 'Contact Me',
    features: [
      'Cross-platform Android & iOS',
      'User authentication + API',
      'Clean UI/UX + basic backend',
      'Deployment guidance',
      '1 month support',
      'Google Play Store fee (~₦10k)',
      'Apple App Store fee (~₦60k/yr)',
    ],
  },
];

export default pricing;
