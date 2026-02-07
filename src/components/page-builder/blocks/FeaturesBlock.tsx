import { FeaturesBlockData } from "../types";
import { Star } from "lucide-react";

interface FeaturesBlockProps {
  data: FeaturesBlockData;
  isEditing?: boolean;
}

export const FeaturesBlock = ({ data, isEditing }: FeaturesBlockProps) => {
  const { features, columns } = data;

  const gridCols = {
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  }[columns];

  const displayFeatures = features?.length > 0 ? features : (isEditing ? [
    { title: 'Feature 1', description: 'Description' },
    { title: 'Feature 2', description: 'Description' },
    { title: 'Feature 3', description: 'Description' },
  ] : []);

  return (
    <div className={`grid ${gridCols} gap-6 w-full`}>
      {displayFeatures.map((feature, index) => (
        <div key={index} className="p-6 rounded-lg bg-card border border-border">
          <Star className="w-8 h-8 text-primary mb-4" />
          <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
          <p className="text-sm text-muted-foreground">{feature.description}</p>
        </div>
      ))}
    </div>
  );
};
