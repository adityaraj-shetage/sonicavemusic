import { Play, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  cover: string;
  duration: number;
}

interface AlbumCardProps {
  id: string;
  title: string;
  subtitle: string;
  cover: string;
  onPlay: () => void;
}

export const AlbumCard = ({ id, title, subtitle, cover, onPlay }: AlbumCardProps) => {
  return (
    <div className="group relative p-4 rounded-lg bg-card hover:bg-secondary transition-all duration-300 cursor-pointer">
      <div className="relative mb-4">
        <img
          src={cover}
          alt={title}
          className="w-full aspect-square rounded-md shadow-card object-cover"
        />
        <Button
          variant="default"
          size="icon-lg"
          onClick={(e) => {
            e.stopPropagation();
            onPlay();
          }}
          className="absolute bottom-2 right-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-lg"
        >
          <Play className="w-6 h-6 fill-current ml-0.5" />
        </Button>
      </div>
      <h3 className="font-semibold text-foreground truncate">{title}</h3>
      <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{subtitle}</p>
    </div>
  );
};

interface TrackRowProps {
  track: Track;
  index: number;
  isPlaying: boolean;
  onPlay: () => void;
}

export const TrackRow = ({ track, index, isPlaying, onPlay }: TrackRowProps) => {
  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div
      onClick={onPlay}
      className="group grid grid-cols-[16px_4fr_3fr_1fr] gap-4 px-4 py-2 rounded-md hover:bg-secondary/50 transition-colors cursor-pointer items-center"
    >
      <div className="flex items-center justify-center">
        <span className={`text-sm ${isPlaying ? "text-primary" : "text-muted-foreground"} group-hover:hidden`}>
          {index + 1}
        </span>
        <Play className="w-4 h-4 text-foreground hidden group-hover:block fill-current" />
      </div>

      <div className="flex items-center gap-3 min-w-0">
        <img
          src={track.cover}
          alt={track.album}
          className="w-10 h-10 rounded object-cover"
        />
        <div className="min-w-0">
          <p className={`font-medium truncate ${isPlaying ? "text-primary" : "text-foreground"}`}>
            {track.title}
          </p>
          <p className="text-sm text-muted-foreground truncate">{track.artist}</p>
        </div>
      </div>

      <p className="text-sm text-muted-foreground truncate">{track.album}</p>

      <div className="flex items-center gap-4">
        <span className="text-sm text-muted-foreground">{formatDuration(track.duration)}</span>
        <Button variant="icon" size="icon-sm" className="opacity-0 group-hover:opacity-100">
          <MoreHorizontal className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
};
