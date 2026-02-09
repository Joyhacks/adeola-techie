import { BlockType, BlockData } from "./types";
import { HeadingBlock } from "./blocks/HeadingBlock";
import { TextBlock } from "./blocks/TextBlock";
import { ImageBlock } from "./blocks/ImageBlock";
import { ButtonBlock } from "./blocks/ButtonBlock";
import { SpacerBlock } from "./blocks/SpacerBlock";
import { HeroBlock } from "./blocks/HeroBlock";
import { DividerBlock } from "./blocks/DividerBlock";
import { CtaBlock } from "./blocks/CtaBlock";
import { FeaturesBlock } from "./blocks/FeaturesBlock";
import { TestimonialBlock } from "./blocks/TestimonialBlock";
import { StatsBlock } from "./blocks/StatsBlock";
import { GalleryBlock } from "./blocks/GalleryBlock";
import { VideoEmbedBlock } from "./blocks/VideoEmbedBlock";
import { AccordionBlock } from "./blocks/AccordionBlock";
import { PricingTableBlock } from "./blocks/PricingTableBlock";
import { ContactFormBlock } from "./blocks/ContactFormBlock";

interface BlockRendererProps {
  type: BlockType;
  data: BlockData;
  isEditing?: boolean;
}

export const BlockRenderer = ({ type, data, isEditing }: BlockRendererProps) => {
  switch (type) {
    case 'heading':
      return <HeadingBlock data={data as any} isEditing={isEditing} />;
    case 'text':
      return <TextBlock data={data as any} isEditing={isEditing} />;
    case 'image':
      return <ImageBlock data={data as any} isEditing={isEditing} />;
    case 'button':
      return <ButtonBlock data={data as any} isEditing={isEditing} />;
    case 'spacer':
      return <SpacerBlock data={data as any} isEditing={isEditing} />;
    case 'hero':
      return <HeroBlock data={data as any} isEditing={isEditing} />;
    case 'divider':
      return <DividerBlock data={data as any} isEditing={isEditing} />;
    case 'cta':
      return <CtaBlock data={data as any} isEditing={isEditing} />;
    case 'features':
      return <FeaturesBlock data={data as any} isEditing={isEditing} />;
    case 'testimonial':
      return <TestimonialBlock data={data as any} isEditing={isEditing} />;
    case 'stats':
      return <StatsBlock data={data as any} isEditing={isEditing} />;
    case 'gallery':
      return <GalleryBlock data={data as any} isEditing={isEditing} />;
    case 'video-embed':
      return <VideoEmbedBlock data={data as any} isEditing={isEditing} />;
    case 'accordion':
      return <AccordionBlock data={data as any} isEditing={isEditing} />;
    case 'pricing-table':
      return <PricingTableBlock data={data as any} isEditing={isEditing} />;
    case 'contact-form':
      return <ContactFormBlock data={data as any} isEditing={isEditing} />;
    default:
      return <div className="p-4 bg-destructive/10 text-destructive">Unknown block type: {type}</div>;
  }
};
