import { GalleryBlockData } from "../types";
import { ImageIcon } from "lucide-react";

interface GalleryBlockProps {
  data: GalleryBlockData;
  isEditing?: boolean;
}

export const GalleryBlock = ({ data, isEditing }: GalleryBlockProps) => {
  const { images, columns, gap } = data;

  const gridCols = {
    2: 'grid-cols-2',
    3: 'grid-cols-2 md:grid-cols-3',
    4: 'grid-cols-2 md:grid-cols-4',
  }[columns];

  if ((!images || images.length === 0) && isEditing) {
    return (
      <div className={`grid ${gridCols} w-full`} style={{ gap: gap || '1rem' }}>
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="aspect-square flex items-center justify-center bg-muted/50 border-2 border-dashed border-muted-foreground/30 rounded-lg"
          >
            <ImageIcon className="w-8 h-8 text-muted-foreground/50" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={`grid ${gridCols} w-full`} style={{ gap: gap || '1rem' }}>
      {images?.map((image, index) => (
        <img
          key={index}
          src={image.src}
          alt={image.alt}
          className="w-full aspect-square object-cover rounded-lg"
        />
      ))}
    </div>
  );
};
