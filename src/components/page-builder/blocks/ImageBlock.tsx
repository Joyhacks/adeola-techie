import { ImageBlockData } from "../types";
import { cn } from "@/lib/utils";
import { ImageIcon } from "lucide-react";

interface ImageBlockProps {
  data: ImageBlockData;
  isEditing?: boolean;
}

export const ImageBlock = ({ data, isEditing }: ImageBlockProps) => {
  const { src, alt, width, height, objectFit, borderRadius } = data;

  if (!src && isEditing) {
    return (
      <div 
        className="flex flex-col items-center justify-center bg-muted/50 border-2 border-dashed border-muted-foreground/30 rounded-lg p-8"
        style={{ width: width || '100%', height: height || '200px' }}
      >
        <ImageIcon className="w-10 h-10 text-muted-foreground/50 mb-2" />
        <span className="text-sm text-muted-foreground">Add an image</span>
      </div>
    );
  }

  if (!src) return null;

  return (
    <img
      src={src}
      alt={alt}
      className={cn("max-w-full")}
      style={{
        width: width || '100%',
        height: height || 'auto',
        objectFit: objectFit || 'cover',
        borderRadius: borderRadius || '0.5rem',
      }}
    />
  );
};
