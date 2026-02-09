import { VideoEmbedBlockData } from "../types";
import { cn } from "@/lib/utils";

interface VideoEmbedBlockProps {
  data: VideoEmbedBlockData;
  isEditing?: boolean;
}

const getEmbedUrl = (url: string): string => {
  // YouTube
  const ytMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]+)/);
  if (ytMatch) return `https://www.youtube.com/embed/${ytMatch[1]}`;
  
  // Vimeo
  const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
  if (vimeoMatch) return `https://player.vimeo.com/video/${vimeoMatch[1]}`;
  
  return url;
};

export const VideoEmbedBlock = ({ data, isEditing }: VideoEmbedBlockProps) => {
  const { url, aspectRatio = '16:9' } = data;

  const ratioMap: Record<string, string> = {
    '16:9': 'aspect-video',
    '4:3': 'aspect-[4/3]',
    '1:1': 'aspect-square',
  };

  if (!url) {
    return (
      <div className={cn("w-full bg-muted/50 flex items-center justify-center rounded-lg", ratioMap[aspectRatio] || 'aspect-video')}>
        <p className="text-muted-foreground text-sm">
          {isEditing ? "Enter a video URL in the property panel" : ""}
        </p>
      </div>
    );
  }

  return (
    <div className={cn("w-full rounded-lg overflow-hidden", ratioMap[aspectRatio] || 'aspect-video')}>
      <iframe
        src={getEmbedUrl(url)}
        className="w-full h-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        title="Embedded video"
      />
    </div>
  );
};
