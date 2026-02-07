import { StatsBlockData } from "../types";

interface StatsBlockProps {
  data: StatsBlockData;
  isEditing?: boolean;
}

export const StatsBlock = ({ data, isEditing }: StatsBlockProps) => {
  const { stats } = data;

  const displayStats = stats?.length > 0 ? stats : (isEditing ? [
    { value: '100+', label: 'Projects' },
    { value: '50+', label: 'Clients' },
    { value: '5+', label: 'Years' },
  ] : []);

  return (
    <div className="flex flex-wrap justify-center gap-8 md:gap-16 p-8 w-full">
      {displayStats.map((stat, index) => (
        <div key={index} className="text-center">
          <p className="text-4xl md:text-5xl font-bold text-primary">{stat.value}</p>
          <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
        </div>
      ))}
    </div>
  );
};
