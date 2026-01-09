
import { CampaignData, BrandData } from './types';

const BRAND_ONER_ACTIVE: BrandData = {
  name: 'Oner Active',
  logo: 'Oner',
  color: '#071F45',
  discountPercent: '10% OFF',
  topProducts: [
    {
      id: 'oa1',
      name: 'Effortless Seamless Leggings',
      brand: 'Oner Active',
      price: '£54',
      imageUrl: 'https://images.unsplash.com/photo-1593164842264-854604db2260?auto=format&fit=crop&q=80&w=1200',
      category: 'Activewear',
      trendScore: 100,
      link: 'https://uk.oneractive.com/collections/effortless',
      editorialInsight: 'From gym to lectures to lounging, the ultimate comfort for long study sessions in every colour you could ever want and two different leg lengths.'
    },
    {
      id: 'oa2',
      name: 'Mid Crew Socks (3 Pack)',
      brand: 'Oner Active',
      price: '£12',
      imageUrl: 'https://images.unsplash.com/photo-1582967702047-11f6920e1c94?auto=format&fit=crop&q=80&w=1200',
      category: 'Accessories',
      trendScore: 98,
      link: 'https://uk.oneractive.com/collections/accessories',
      editorialInsight: 'Cost-effective multi-packs that reduce laundry frequency. Student budget hero.'
    },
    {
      id: 'oa3',
      name: 'Mellow Soft Long Sleeve Top',
      brand: 'Oner Active',
      price: '£36',
      imageUrl: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&q=80&w=1200',
      category: 'Activewear',
      trendScore: 95,
      link: 'https://uk.oneractive.com/collections/mellow-soft',
      editorialInsight: 'Ultra-soft fabric for all-day comfort during revision or just chilling.'
    },
    {
      id: 'oa4',
      name: 'Unified High-Waisted Leggings',
      brand: 'Oner Active',
      price: '£56',
      imageUrl: 'https://images.unsplash.com/photo-1571945153237-4929e783ee4a?auto=format&fit=crop&q=80&w=1200',
      category: 'Activewear',
      trendScore: 92,
      link: 'https://uk.oneractive.com/collections/unified',
      editorialInsight: 'Flattering and high-coverage, perfect for training and casual social wear.'
    },
    {
      id: 'oa5',
      name: 'Unified Twist Sports Bra',
      brand: 'Oner Active',
      price: '£38',
      imageUrl: 'https://images.unsplash.com/photo-1583454110551-21f2fa2ec617?auto=format&fit=crop&q=80&w=1200',
      category: 'Activewear',
      trendScore: 90,
      link: 'https://uk.oneractive.com/collections/unified',
      editorialInsight: 'Ultra flattering, supportive, and comfy for everyday activities.'
    }
  ]
};

const BRAND_ASOS: BrandData = {
  name: 'ASOS',
  logo: 'ASOS',
  color: '#ffffff',
  discountPercent: '20% OFF',
  topProducts: [
    {
      id: 'a1',
      name: 'Oversized Hoodie in Black',
      brand: 'ASOS DESIGN',
      price: '£25',
      imageUrl: 'https://images.unsplash.com/photo-1551488852-7a33d8292d55?auto=format&fit=crop&q=80&w=1200',
      category: 'Fashion',
      trendScore: 98,
      link: '#',
      editorialInsight: 'The standard campus library uniform.'
    }
  ]
};

const BRAND_OH_POLLY: BrandData = {
  name: 'Oh Polly',
  logo: 'Oh Polly',
  color: '#f5e1e1',
  discountPercent: '15% OFF',
  topProducts: [
    {
      id: 'op1',
      name: 'Cut Out Mini Dress',
      brand: 'Oh Polly',
      price: '£42',
      imageUrl: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=1200',
      category: 'Fashion',
      trendScore: 94,
      link: '#',
      editorialInsight: 'Leading the way for night-out essentials.'
    }
  ]
};

const COMMON_BRANDS = [BRAND_ONER_ACTIVE, BRAND_ASOS, BRAND_OH_POLLY];

export const CAMPAIGNS: CampaignData[] = [
  {
    id: 'black-friday',
    title: 'Black Friday',
    subtitle: 'THE PULSE: SHOPPING MANIA',
    description: 'The biggest shopping event of the year, decoded for student budgets.',
    brands: COMMON_BRANDS,
    keyTakeaways: [],
    categoryData: [
      { name: 'Leggings', value: 65 },
      { name: 'Tops', value: 25 },
      { name: 'Socks', value: 10 }
    ],
    poll: {
      question: "Did you stick to your budget?",
      options: [{ id: 'o1', label: 'Strictly Budgeted', votes: 12000 }, { id: 'o2', label: 'Treat Yourself Mode', votes: 45000 }]
    },
    socialPosts: []
  },
  {
    id: 'freshers',
    title: 'Freshers - Back to School',
    subtitle: 'THE PULSE: CAMPUS TRENDS',
    description: 'The definitive guide to what students are packing for the new semester.',
    brands: [BRAND_ASOS, BRAND_OH_POLLY],
    keyTakeaways: [],
    categoryData: [
      { name: 'Leggings', value: 50 },
      { name: 'Tops', value: 35 },
      { name: 'Socks', value: 15 }
    ],
    poll: {
      question: "What's your campus must-have?",
      options: [{ id: 'o1', label: 'AirPods Max', votes: 4500 }, { id: 'o2', label: 'Stanley Cup', votes: 3800 }]
    },
    socialPosts: []
  }
];

export const BEHAVIOR_POINTS = [
  {
    title: "Leggings are life, obviously",
    description: "Perfect for a 9 am lecture, a library sesh, and a gym session without a single change. Efficiency is key—don't be the only one without a versatile pair and stock up this Black Friday."
  },
  {
    title: "Comfort is king (or queen)",
    description: "Students snapped up Mellow Soft tops last Black Friday. Imagine the softest fabric imaginable for deadline season—it's basically a hug in clothing form, and you need this in your life."
  },
  {
    title: "Coordinated sets are everything",
    description: "The Unified collection was a massive hit. Leggings, jackets, bras... students were building full sets. Looking put-together for that seminar after a spin class is a whole mood."
  }
];
