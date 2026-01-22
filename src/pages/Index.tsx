import { useState, useEffect } from "react";
import { Sidebar } from "@/components/Sidebar";
import { MusicPlayer } from "@/components/MusicPlayer";
import { AlbumCard, TrackRow } from "@/components/AlbumCard";
import { AiAssistant } from "@/components/AiAssistant";
import { AuthDialog } from "@/components/AuthDialog";
import { SearchDialog } from "@/components/SearchDialog";
import { Bell, ChevronLeft, ChevronRight, User, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

import album1 from "@/assets/album-1.jpg";
import album2 from "@/assets/album-2.jpg";
import album3 from "@/assets/album-3.jpg";
import album4 from "@/assets/album-4.jpg";
import album5 from "@/assets/album-5.jpg";
import album6 from "@/assets/album-6.jpg";

const albums = [
  { id: "1", title: "Neon Dreams", subtitle: "Electronic • 2024", cover: album1 },
  { id: "2", title: "Golden Hour", subtitle: "Lo-fi Beats", cover: album2 },
  { id: "3", title: "Night City", subtitle: "Cyberpunk Vibes", cover: album3 },
  { id: "4", title: "Emerald Flow", subtitle: "Ambient • Chill", cover: album4 },
  { id: "5", title: "Cosmic Journey", subtitle: "Space Ambient", cover: album5 },
  { id: "6", title: "Abstract Emotions", subtitle: "Experimental", cover: album6 },
];

const tracks = [
  { id: "1", title: "Midnight Drive", artist: "Neon Pulse", album: "Neon Dreams", cover: album1, duration: 234 },
  { id: "2", title: "Sunset Boulevard", artist: "Chillwave", album: "Golden Hour", cover: album2, duration: 198 },
  { id: "3", title: "Rain City", artist: "Cyber Collective", album: "Night City", cover: album3, duration: 267 },
  { id: "4", title: "Forest Meditation", artist: "Nature Sounds", album: "Emerald Flow", cover: album4, duration: 312 },
  { id: "5", title: "Interstellar", artist: "Space Ambient", album: "Cosmic Journey", cover: album5, duration: 289 },
  { id: "6", title: "Inner Peace", artist: "Mind Flow", album: "Abstract Emotions", cover: album6, duration: 245 },
  { id: "7", title: "Electric Dreams", artist: "Neon Pulse", album: "Neon Dreams", cover: album1, duration: 201 },
  { id: "8", title: "Morning Coffee", artist: "Chillwave", album: "Golden Hour", cover: album2, duration: 178 },
];

const Index = () => {
  const [activeTab, setActiveTab] = useState("home");
  const [currentTrack, setCurrentTrack] = useState(tracks[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showAi, setShowAi] = useState(true);
  const [showAuthDialog, setShowAuthDialog] = useState(false);
  const [showSearchDialog, setShowSearchDialog] = useState(false);
  const [user, setUser] = useState<{ email: string; name: string } | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    // Check for stored user on mount
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handlePlayTrack = (track: typeof tracks[0]) => {
    setCurrentTrack(track);
    setIsPlaying(true);
  };

  const handlePlayAlbum = (albumId: string) => {
    const albumTrack = tracks.find((t) => t.album === albums.find((a) => a.id === albumId)?.title);
    if (albumTrack) {
      handlePlayTrack(albumTrack);
    }
  };

  const handleNext = () => {
    const currentIndex = tracks.findIndex((t) => t.id === currentTrack?.id);
    const nextTrack = tracks[(currentIndex + 1) % tracks.length];
    setCurrentTrack(nextTrack);
  };

  const handlePrevious = () => {
    const currentIndex = tracks.findIndex((t) => t.id === currentTrack?.id);
    const prevTrack = tracks[(currentIndex - 1 + tracks.length) % tracks.length];
    setCurrentTrack(prevTrack);
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    toast({
      title: "Logged out",
      description: "You have been logged out successfully",
    });
  };

  const handleSearchOpen = () => {
    setShowSearchDialog(true);
  };

  return (
    <div className="h-screen flex flex-col bg-background overflow-hidden">
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <Sidebar 
          activeTab={activeTab} 
          setActiveTab={setActiveTab}
          onSearchClick={handleSearchOpen}
        />

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          {/* Header */}
          <header className="sticky top-0 z-10 flex items-center justify-between px-8 py-4 bg-background/80 backdrop-blur-md">
            <div className="flex items-center gap-2">
              <Button variant="icon" size="icon">
                <ChevronLeft className="w-5 h-5" />
              </Button>
              <Button variant="icon" size="icon">
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="icon" size="icon">
                <Bell className="w-5 h-5" />
              </Button>
              {user ? (
                <>
                  <Button variant="secondary" size="sm" className="gap-2">
                    <User className="w-4 h-4" />
                    {user.name}
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="gap-2"
                    onClick={handleLogout}
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </Button>
                </>
              ) : (
                <Button 
                  variant="secondary" 
                  size="sm" 
                  className="gap-2"
                  onClick={() => setShowAuthDialog(true)}
                >
                  <User className="w-4 h-4" />
                  Login
                </Button>
              )}
            </div>
          </header>

          <div className="px-8 pb-8">
            {/* Hero Section */}
            <section className="mb-8">
              <h1 className="text-3xl font-bold text-foreground mb-2">Good evening</h1>
              <p className="text-muted-foreground">Discover new music with AI-powered recommendations</p>
            </section>

            <div className="flex gap-6">
              {/* Left Column - Browse */}
              <div className={showAi ? "flex-1" : "w-full"}>
                {/* Featured Albums */}
                <section className="mb-8">
                  <h2 className="text-xl font-bold text-foreground mb-4">Featured Albums</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
                    {albums.map((album) => (
                      <AlbumCard
                        key={album.id}
                        {...album}
                        onPlay={() => handlePlayAlbum(album.id)}
                      />
                    ))}
                  </div>
                </section>

                {/* Popular Tracks */}
                <section>
                  <h2 className="text-xl font-bold text-foreground mb-4">Popular Tracks</h2>
                  <div className="bg-card rounded-xl p-4">
                    <div className="grid grid-cols-[16px_4fr_3fr_1fr] gap-4 px-4 py-2 text-sm text-muted-foreground border-b border-border mb-2">
                      <span>#</span>
                      <span>Title</span>
                      <span>Album</span>
                      <span>Duration</span>
                    </div>
                    {tracks.map((track, index) => (
                      <TrackRow
                        key={track.id}
                        track={track}
                        index={index}
                        isPlaying={currentTrack?.id === track.id && isPlaying}
                        onPlay={() => handlePlayTrack(track)}
                      />
                    ))}
                  </div>
                </section>
              </div>

              {/* Right Column - AI Assistant */}
              {showAi && (
                <div className="w-80 flex-shrink-0 animate-slide-in">
                  <AiAssistant onPlayTrack={handlePlayTrack} tracks={tracks} />
                </div>
              )}
            </div>
          </div>
        </main>
      </div>

      {/* Music Player */}
      <MusicPlayer
        currentTrack={currentTrack}
        isPlaying={isPlaying}
        onPlayPause={() => setIsPlaying(!isPlaying)}
        onNext={handleNext}
        onPrevious={handlePrevious}
      />

      {/* Auth Dialog */}
      <AuthDialog
        open={showAuthDialog}
        onOpenChange={setShowAuthDialog}
        onAuthSuccess={setUser}
      />

      {/* Search Dialog */}
      <SearchDialog
        open={showSearchDialog}
        onOpenChange={setShowSearchDialog}
        tracks={tracks}
        albums={albums}
        onPlayTrack={handlePlayTrack}
        onPlayAlbum={handlePlayAlbum}
      />
    </div>
  );
};

export default Index;
