export type BlockType = 
  | 'heading'
  | 'text'
  | 'image'
  | 'button'
  | 'spacer'
  | 'hero'
  | 'gallery'
  | 'cta'
  | 'features'
  | 'testimonial'
  | 'stats'
  | 'divider'
  | 'video-embed'
  | 'accordion'
  | 'pricing-table'
  | 'contact-form';

export interface HeadingBlockData {
  text: string;
  level: 'h1' | 'h2' | 'h3' | 'h4';
  alignment: 'left' | 'center' | 'right';
}

export interface TextBlockData {
  content: string;
  alignment: 'left' | 'center' | 'right';
}

export interface ImageBlockData {
  src: string;
  alt: string;
  width?: string;
  height?: string;
  objectFit: 'cover' | 'contain' | 'fill';
  borderRadius?: string;
}

export interface ButtonBlockData {
  text: string;
  url: string;
  variant: 'default' | 'outline' | 'secondary' | 'ghost';
  size: 'default' | 'sm' | 'lg';
  alignment: 'left' | 'center' | 'right';
}

export interface SpacerBlockData {
  height: string;
}

export interface HeroBlockData {
  title: string;
  subtitle: string;
  backgroundImage?: string;
  backgroundColor?: string;
  ctaText?: string;
  ctaUrl?: string;
  alignment: 'left' | 'center' | 'right';
  minHeight: string;
}

export interface GalleryBlockData {
  images: Array<{ src: string; alt: string }>;
  columns: 2 | 3 | 4;
  gap: string;
}

export interface CtaBlockData {
  title: string;
  description: string;
  buttonText: string;
  buttonUrl: string;
  backgroundColor?: string;
}

export interface FeaturesBlockData {
  features: Array<{
    icon?: string;
    title: string;
    description: string;
  }>;
  columns: 2 | 3 | 4;
}

export interface TestimonialBlockData {
  quote: string;
  author: string;
  role?: string;
  avatar?: string;
}

export interface StatsBlockData {
  stats: Array<{
    value: string;
    label: string;
  }>;
}

export interface DividerBlockData {
  style: 'solid' | 'dashed' | 'dotted';
  color?: string;
  margin: string;
}

export interface VideoEmbedBlockData {
  url: string;
  aspectRatio: '16:9' | '4:3' | '1:1';
}

export interface AccordionBlockData {
  items: Array<{ title: string; content: string }>;
}

export interface PricingPlan {
  name: string;
  price: string;
  period?: string;
  features: string[];
  buttonText?: string;
  buttonUrl?: string;
  highlighted?: boolean;
}

export interface PricingTableBlockData {
  plans: PricingPlan[];
}

export interface ContactFormBlockData {
  title?: string;
  description?: string;
  fields: string[];
  submitText: string;
}

export type BlockData = 
  | HeadingBlockData
  | TextBlockData
  | ImageBlockData
  | ButtonBlockData
  | SpacerBlockData
  | HeroBlockData
  | GalleryBlockData
  | CtaBlockData
  | FeaturesBlockData
  | TestimonialBlockData
  | StatsBlockData
  | DividerBlockData
  | VideoEmbedBlockData
  | AccordionBlockData
  | PricingTableBlockData
  | ContactFormBlockData;

export interface PageBlock {
  id: string;
  portfolio_id: string | null;
  page_key: string;
  block_type: BlockType;
  block_data: BlockData;
  display_order: number;
  parent_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface BlockConfig {
  type: BlockType;
  label: string;
  icon: string;
  defaultData: BlockData;
}

export const BLOCK_CONFIGS: BlockConfig[] = [
  {
    type: 'heading',
    label: 'Heading',
    icon: 'Type',
    defaultData: { text: 'New Heading', level: 'h2', alignment: 'left' } as HeadingBlockData,
  },
  {
    type: 'text',
    label: 'Text',
    icon: 'AlignLeft',
    defaultData: { content: 'Enter your text here...', alignment: 'left' } as TextBlockData,
  },
  {
    type: 'image',
    label: 'Image',
    icon: 'Image',
    defaultData: { src: '', alt: '', objectFit: 'cover' } as ImageBlockData,
  },
  {
    type: 'button',
    label: 'Button',
    icon: 'Square',
    defaultData: { text: 'Click Me', url: '#', variant: 'default', size: 'default', alignment: 'left' } as ButtonBlockData,
  },
  {
    type: 'spacer',
    label: 'Spacer',
    icon: 'Minus',
    defaultData: { height: '2rem' } as SpacerBlockData,
  },
  {
    type: 'hero',
    label: 'Hero Section',
    icon: 'Layout',
    defaultData: { 
      title: 'Welcome', 
      subtitle: 'Your tagline here', 
      alignment: 'center', 
      minHeight: '60vh' 
    } as HeroBlockData,
  },
  {
    type: 'gallery',
    label: 'Gallery',
    icon: 'Grid3X3',
    defaultData: { images: [], columns: 3, gap: '1rem' } as GalleryBlockData,
  },
  {
    type: 'cta',
    label: 'Call to Action',
    icon: 'Megaphone',
    defaultData: { 
      title: 'Ready to get started?', 
      description: 'Join us today', 
      buttonText: 'Get Started', 
      buttonUrl: '#' 
    } as CtaBlockData,
  },
  {
    type: 'features',
    label: 'Features',
    icon: 'LayoutGrid',
    defaultData: { 
      features: [
        { title: 'Feature 1', description: 'Description here' },
        { title: 'Feature 2', description: 'Description here' },
        { title: 'Feature 3', description: 'Description here' },
      ], 
      columns: 3 
    } as FeaturesBlockData,
  },
  {
    type: 'testimonial',
    label: 'Testimonial',
    icon: 'Quote',
    defaultData: { quote: 'Amazing service!', author: 'John Doe', role: 'CEO' } as TestimonialBlockData,
  },
  {
    type: 'stats',
    label: 'Statistics',
    icon: 'BarChart3',
    defaultData: { 
      stats: [
        { value: '100+', label: 'Projects' },
        { value: '50+', label: 'Clients' },
        { value: '5+', label: 'Years' },
      ] 
    } as StatsBlockData,
  },
  {
    type: 'divider',
    label: 'Divider',
    icon: 'SeparatorHorizontal',
    defaultData: { style: 'solid', margin: '2rem' } as DividerBlockData,
  },
  {
    type: 'video-embed',
    label: 'Video Embed',
    icon: 'Play',
    defaultData: { url: '', aspectRatio: '16:9' } as VideoEmbedBlockData,
  },
  {
    type: 'accordion',
    label: 'Accordion',
    icon: 'ChevronDown',
    defaultData: { items: [{ title: 'Question 1', content: 'Answer here...' }, { title: 'Question 2', content: 'Answer here...' }] } as AccordionBlockData,
  },
  {
    type: 'pricing-table',
    label: 'Pricing Table',
    icon: 'DollarSign',
    defaultData: { plans: [{ name: 'Basic', price: '$9', period: 'month', features: ['Feature 1'], buttonText: 'Get Started' }, { name: 'Pro', price: '$29', period: 'month', features: ['Feature 1', 'Feature 2'], highlighted: true, buttonText: 'Get Started' }] } as PricingTableBlockData,
  },
  {
    type: 'contact-form',
    label: 'Contact Form',
    icon: 'Mail',
    defaultData: { title: 'Get in Touch', description: 'We\'d love to hear from you', fields: ['name', 'email', 'message'], submitText: 'Send Message' } as ContactFormBlockData,
  },
];
