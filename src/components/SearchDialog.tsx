import { useState, useEffect } from "react";
import { Music, Album, User } from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";

interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  cover: string;
  duration: number;
}

interface Album {
  id: string;
  title: string;
  subtitle: string;
  cover: string;
}

interface SearchDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  tracks: Track[];
  albums: Album[];
  onPlayTrack: (track: Track) => void;
  onPlayAlbum: (albumId: string) => void;
}

export const SearchDialog = ({
  open,
  onOpenChange,
  tracks,
  albums,
  onPlayTrack,
  onPlayAlbum,
}: SearchDialogProps) => {
  const [search, setSearch] = useState("");

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [open, onOpenChange]);

  const filteredTracks = tracks.filter(
    (track) =>
      track.title.toLowerCase().includes(search.toLowerCase()) ||
      track.artist.toLowerCase().includes(search.toLowerCase()) ||
      track.album.toLowerCase().includes(search.toLowerCase())
  );

  const filteredAlbums = albums.filter(
    (album) =>
      album.title.toLowerCase().includes(search.toLowerCase()) ||
      album.subtitle.toLowerCase().includes(search.toLowerCase())
  );

  const uniqueArtists = Array.from(
    new Set(tracks.map((track) => track.artist))
  ).filter((artist) => artist.toLowerCase().includes(search.toLowerCase()));

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput
        placeholder="Search for songs, albums, or artists..."
        value={search}
        onValueChange={setSearch}
      />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        
        {filteredTracks.length > 0 && (
          <CommandGroup heading="Songs">
            {filteredTracks.slice(0, 5).map((track) => (
              <CommandItem
                key={track.id}
                onSelect={() => {
                  onPlayTrack(track);
                  onOpenChange(false);
                }}
                className="flex items-center gap-3 cursor-pointer"
              >
                <img
                  src={track.cover}
                  alt={track.album}
                  className="w-10 h-10 rounded object-cover"
                />
                <div className="flex flex-col flex-1 min-w-0">
                  <span className="font-medium truncate">{track.title}</span>
                  <span className="text-xs text-muted-foreground truncate">
                    {track.artist}
                  </span>
                </div>
                <Music className="w-4 h-4 text-muted-foreground" />
              </CommandItem>
            ))}
          </CommandGroup>
        )}

        {filteredAlbums.length > 0 && (
          <CommandGroup heading="Albums">
            {filteredAlbums.slice(0, 5).map((album) => (
              <CommandItem
                key={album.id}
                onSelect={() => {
                  onPlayAlbum(album.id);
                  onOpenChange(false);
                }}
                className="flex items-center gap-3 cursor-pointer"
              >
                <img
                  src={album.cover}
                  alt={album.title}
                  className="w-10 h-10 rounded object-cover"
                />
                <div className="flex flex-col flex-1 min-w-0">
                  <span className="font-medium truncate">{album.title}</span>
                  <span className="text-xs text-muted-foreground truncate">
                    {album.subtitle}
                  </span>
                </div>
                <Album className="w-4 h-4 text-muted-foreground" />
              </CommandItem>
            ))}
          </CommandGroup>
        )}

        {uniqueArtists.length > 0 && (
          <CommandGroup heading="Artists">
            {uniqueArtists.slice(0, 5).map((artist) => (
              <CommandItem
                key={artist}
                onSelect={() => {
                  const artistTrack = tracks.find((t) => t.artist === artist);
                  if (artistTrack) {
                    onPlayTrack(artistTrack);
                    onOpenChange(false);
                  }
                }}
                className="flex items-center gap-3 cursor-pointer"
              >
                <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                  <User className="w-5 h-5 text-muted-foreground" />
                </div>
                <span className="font-medium">{artist}</span>
              </CommandItem>
            ))}
          </CommandGroup>
        )}
      </CommandList>
    </CommandDialog>
  );
};
