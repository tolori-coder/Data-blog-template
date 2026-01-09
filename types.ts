
export interface Product {
  id: string;
  name: string;
  brand: string;
  imageUrl: string;
  category: string;
  trendScore: number;
  link: string;
  price?: string;
  editorialInsight?: string; // Why students like it
  editorialTitle?: string; // H1 for the deep dive section
}

export interface BrandData {
  name: string;
  logo: string;
  color: string;
  discountPercent: string; // e.g. "20% Off"
  topProducts: Product[];
}

export interface ChartDataPoint {
  name: string;
  value: number;
}

export interface KeyTakeaway {
  id: string;
  title: string;
  description: string;
  icon: 'trend' | 'bundle' | 'time' | 'device';
}

export interface PollData {
  question: string;
  options: { id: string; label: string; votes: number }[];
}

export interface SocialPost {
  id: string;
  platform: 'tiktok' | 'instagram';
  username: string;
  userAvatar: string;
  contentUrl: string;
  caption: string;
  likes: string;
  comments: string;
}

export interface CampaignData {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  keyTakeaways: KeyTakeaway[];
  categoryData: ChartDataPoint[];
  brands: BrandData[];
  poll: PollData;
  socialPosts: SocialPost[];
}