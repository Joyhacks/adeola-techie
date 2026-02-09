import { useDraggable } from "@dnd-kit/core";
import { 
  Type, AlignLeft, Image, Square, Minus, Layout, 
  Grid3X3, Megaphone, LayoutGrid, Quote, BarChart3, SeparatorHorizontal,
  Play, ChevronDown, DollarSign, Mail
} from "lucide-react";
import { BLOCK_CONFIGS, BlockType } from "./types";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ElementType> = {
  Type,
  AlignLeft,
  Image,
  Square,
  Minus,
  Layout,
  Grid3X3,
  Megaphone,
  LayoutGrid,
  Quote,
  BarChart3,
  SeparatorHorizontal,
  Play,
  ChevronDown,
  DollarSign,
  Mail,
};

interface DraggableBlockProps {
  type: BlockType;
  label: string;
  icon: string;
}

const DraggableBlock = ({ type, label, icon }: DraggableBlockProps) => {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `new-${type}`,
    data: { type, isNew: true },
  });

  const IconComponent = iconMap[icon] || Square;

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className={cn(
        "flex items-center gap-2 p-3 rounded-lg border border-border bg-card cursor-grab hover:border-primary/50 hover:bg-accent transition-colors",
        isDragging && "opacity-50 cursor-grabbing"
      )}
    >
      <IconComponent className="w-4 h-4 text-muted-foreground" />
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
};

export const BlockLibrary = () => {
  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
        Blocks
      </h3>
      <div className="grid grid-cols-2 gap-2">
        {BLOCK_CONFIGS.map((config) => (
          <DraggableBlock
            key={config.type}
            type={config.type}
            label={config.label}
            icon={config.icon}
          />
        ))}
      </div>
    </div>
  );
};
