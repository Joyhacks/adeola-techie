import { HeroBlockData } from "../types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface HeroBlockProps {
  data: HeroBlockData;
  isEditing?: boolean;
}

export const HeroBlock = ({ data, isEditing }: HeroBlockProps) => {
  const { title, subtitle, backgroundImage, backgroundColor, ctaText, ctaUrl, alignment, minHeight } = data;

  const alignmentClass = {
    left: "items-start text-left",
    center: "items-center text-center",
    right: "items-end text-right",
  }[alignment];

  return (
    <div
      className={cn(
        "flex flex-col justify-center p-8 md:p-16 rounded-lg w-full",
        alignmentClass
      )}
      style={{
        minHeight: minHeight || '60vh',
        backgroundImage: backgroundImage ? `url(${backgroundImage})` : undefined,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundColor: backgroundColor || 'hsl(var(--muted))',
      }}
    >
      <h1 className="text-4xl md:text-6xl font-bold mb-4">
        {title || (isEditing ? "Hero Title" : "")}
      </h1>
      <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl">
        {subtitle || (isEditing ? "Your subtitle goes here" : "")}
      </p>
      {(ctaText || isEditing) && (
        <Button size="lg" className={isEditing ? "pointer-events-none" : ""}>
          {ctaText || "Call to Action"}
        </Button>
      )}
    </div>
  );
};
