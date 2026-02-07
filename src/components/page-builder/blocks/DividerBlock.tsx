import { DividerBlockData } from "../types";

interface DividerBlockProps {
  data: DividerBlockData;
  isEditing?: boolean;
}

export const DividerBlock = ({ data }: DividerBlockProps) => {
  const { style, color, margin } = data;

  return (
    <hr
      className="w-full"
      style={{
        borderStyle: style || 'solid',
        borderColor: color || 'hsl(var(--border))',
        margin: `${margin || '2rem'} 0`,
      }}
    />
  );
};
