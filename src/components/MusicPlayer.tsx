import { useState, useRef, useEffect } from "react";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Repeat,
  Shuffle,
  Volume2,
  VolumeX,
  Heart,
  Maximize2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";

interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  cover: string;
  duration: number;
}

interface MusicPlayerProps {
  currentTrack: Track | null;
  isPlaying: boolean;
  onPlayPause: () => void;
  onNext: () => void;
  onPrevious: () => void;
}

export const MusicPlayer = ({
  currentTrack,
  isPlaying,
  onPlayPause,
  onNext,
  onPrevious,
}: MusicPlayerProps) => {
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(80);
  const [isMuted, setIsMuted] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && currentTrack) {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            onNext();
            return 0;
          }
          return prev + 0.5;
        });
      }, currentTrack.duration * 5);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentTrack, onNext]);

  const formatTime = (percentage: number, duration: number) => {
    const seconds = Math.floor((percentage / 100) * duration);
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  if (!currentTrack) {
    return (
      <div className="h-24 gradient-player border-t border-border flex items-center justify-center">
        <p className="text-muted-foreground">Select a track to play</p>
      </div>
    );
  }

  return (
    <div className="h-24 gradient-player border-t border-border px-4 flex items-center justify-between">
      {/* Track Info */}
      <div className="flex items-center gap-4 w-1/4 min-w-0">
        <img
          src={currentTrack.cover}
          alt={currentTrack.album}
          className="w-14 h-14 rounded-md shadow-card object-cover"
        />
        <div className="min-w-0">
          <p className="font-medium text-foreground truncate">{currentTrack.title}</p>
          <p className="text-sm text-muted-foreground truncate">{currentTrack.artist}</p>
        </div>
        <Button
          variant="icon"
          size="icon-sm"
          onClick={() => setIsLiked(!isLiked)}
          className={cn(isLiked && "text-primary")}
        >
          <Heart className={cn("w-4 h-4", isLiked && "fill-current")} />
        </Button>
      </div>

      {/* Player Controls */}
      <div className="flex flex-col items-center gap-2 w-2/4 max-w-xl">
        <div className="flex items-center gap-4">
          <Button
            variant="icon"
            size="icon-sm"
            onClick={() => setShuffle(!shuffle)}
            className={cn(shuffle && "text-primary")}
          >
            <Shuffle className="w-4 h-4" />
          </Button>
          <Button variant="icon" size="icon-sm" onClick={onPrevious}>
            <SkipBack className="w-5 h-5 fill-current" />
          </Button>
          <Button variant="player" size="icon" onClick={onPlayPause}>
            {isPlaying ? (
              <Pause className="w-5 h-5 fill-current" />
            ) : (
              <Play className="w-5 h-5 fill-current ml-0.5" />
            )}
          </Button>
          <Button variant="icon" size="icon-sm" onClick={onNext}>
            <SkipForward className="w-5 h-5 fill-current" />
          </Button>
          <Button
            variant="icon"
            size="icon-sm"
            onClick={() => setRepeat(!repeat)}
            className={cn(repeat && "text-primary")}
          >
            <Repeat className="w-4 h-4" />
          </Button>
        </div>

        {/* Progress Bar */}
        <div className="w-full flex items-center gap-2">
          <span className="text-xs text-muted-foreground w-10 text-right">
            {formatTime(progress, currentTrack.duration)}
          </span>
          <Slider
            value={[progress]}
            onValueChange={([value]) => setProgress(value)}
            max={100}
            step={0.1}
            className="flex-1"
          />
          <span className="text-xs text-muted-foreground w-10">
            {formatTime(100, currentTrack.duration)}
          </span>
        </div>
      </div>

      {/* Volume Controls */}
      <div className="flex items-center gap-3 w-1/4 justify-end">
        <Button
          variant="icon"
          size="icon-sm"
          onClick={() => setIsMuted(!isMuted)}
        >
          {isMuted || volume === 0 ? (
            <VolumeX className="w-5 h-5" />
          ) : (
            <Volume2 className="w-5 h-5" />
          )}
        </Button>
        <Slider
          value={[isMuted ? 0 : volume]}
          onValueChange={([value]) => {
            setVolume(value);
            setIsMuted(false);
          }}
          max={100}
          step={1}
          className="w-24"
        />
        <Button variant="icon" size="icon-sm">
          <Maximize2 className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
};
