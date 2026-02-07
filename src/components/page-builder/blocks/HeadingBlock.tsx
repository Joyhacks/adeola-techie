import { HeadingBlockData } from "../types";
import { cn } from "@/lib/utils";

interface HeadingBlockProps {
  data: HeadingBlockData;
  isEditing?: boolean;
}

export const HeadingBlock = ({ data, isEditing }: HeadingBlockProps) => {
  const { text, level, alignment } = data;

  const alignmentClass = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  }[alignment];

  const sizeClass = {
    h1: "text-4xl md:text-5xl font-bold",
    h2: "text-3xl md:text-4xl font-bold",
    h3: "text-2xl md:text-3xl font-semibold",
    h4: "text-xl md:text-2xl font-semibold",
  }[level];

  const content = text || (isEditing ? "Enter heading..." : "");

  if (level === 'h1') {
    return <h1 className={cn(sizeClass, alignmentClass, "w-full")}>{content}</h1>;
  }
  if (level === 'h2') {
    return <h2 className={cn(sizeClass, alignmentClass, "w-full")}>{content}</h2>;
  }
  if (level === 'h3') {
    return <h3 className={cn(sizeClass, alignmentClass, "w-full")}>{content}</h3>;
  }
  return <h4 className={cn(sizeClass, alignmentClass, "w-full")}>{content}</h4>;
};
