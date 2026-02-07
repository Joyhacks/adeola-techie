import { TextBlockData } from "../types";
import { cn } from "@/lib/utils";

interface TextBlockProps {
  data: TextBlockData;
  isEditing?: boolean;
}

export const TextBlock = ({ data, isEditing }: TextBlockProps) => {
  const { content, alignment } = data;

  const alignmentClass = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  }[alignment];

  return (
    <p className={cn("text-base leading-relaxed text-muted-foreground w-full", alignmentClass)}>
      {content || (isEditing ? "Enter your text..." : "")}
    </p>
  );
};
