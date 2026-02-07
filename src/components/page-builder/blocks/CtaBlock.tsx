import { CtaBlockData } from "../types";
import { Button } from "@/components/ui/button";

interface CtaBlockProps {
  data: CtaBlockData;
  isEditing?: boolean;
}

export const CtaBlock = ({ data, isEditing }: CtaBlockProps) => {
  const { title, description, buttonText, buttonUrl, backgroundColor } = data;

  return (
    <div
      className="flex flex-col items-center text-center p-8 md:p-12 rounded-lg w-full"
      style={{ backgroundColor: backgroundColor || 'hsl(var(--primary)/0.1)' }}
    >
      <h2 className="text-2xl md:text-3xl font-bold mb-4">
        {title || (isEditing ? "Call to Action Title" : "")}
      </h2>
      <p className="text-muted-foreground mb-6 max-w-xl">
        {description || (isEditing ? "Description text goes here" : "")}
      </p>
      <Button size="lg" className={isEditing ? "pointer-events-none" : ""}>
        {buttonText || "Get Started"}
      </Button>
    </div>
  );
};
