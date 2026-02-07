import { ButtonBlockData } from "../types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ButtonBlockProps {
  data: ButtonBlockData;
  isEditing?: boolean;
}

export const ButtonBlock = ({ data, isEditing }: ButtonBlockProps) => {
  const { text, url, variant, size, alignment } = data;

  const alignmentClass = {
    left: "justify-start",
    center: "justify-center",
    right: "justify-end",
  }[alignment];

  const handleClick = (e: React.MouseEvent) => {
    if (isEditing) {
      e.preventDefault();
    }
  };

  return (
    <div className={cn("flex w-full", alignmentClass)}>
      <Button 
        variant={variant} 
        size={size} 
        onClick={handleClick}
        className={isEditing ? "pointer-events-none" : ""}
      >
        {text || "Button"}
      </Button>
    </div>
  );
};
