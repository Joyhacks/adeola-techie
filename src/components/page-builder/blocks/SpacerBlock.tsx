import { SpacerBlockData } from "../types";

interface SpacerBlockProps {
  data: SpacerBlockData;
  isEditing?: boolean;
}

export const SpacerBlock = ({ data, isEditing }: SpacerBlockProps) => {
  const { height } = data;

  return (
    <div 
      className={isEditing ? "border border-dashed border-muted-foreground/30 bg-muted/20 rounded" : ""}
      style={{ height: height || '2rem' }}
    />
  );
};
