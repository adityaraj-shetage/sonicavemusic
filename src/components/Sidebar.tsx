import { Home, Search, Library, PlusCircle, Heart, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onSearchClick?: () => void;
}

const navItems = [
  { id: "home", label: "Home", icon: Home },
  { id: "search", label: "Search", icon: Search },
  { id: "library", label: "Your Library", icon: Library },
];

const playlists = [
  "Liked Songs",
  "Chill Vibes",
  "Workout Mix",
  "Focus Flow",
  "Evening Jazz",
];

export const Sidebar = ({ activeTab, setActiveTab, onSearchClick }: SidebarProps) => {
  const handleNavClick = (id: string) => {
    if (id === "search" && onSearchClick) {
      onSearchClick();
    } else {
      setActiveTab(id);
    }
  };

  return (
    <aside className="w-64 bg-sidebar flex flex-col h-full">
      {/* Logo */}
      <div className="p-6">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold text-foreground">Sonicave</span>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="px-3">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleNavClick(item.id)}
            className={cn(
              "w-full flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-200",
              activeTab === item.id
                ? "bg-sidebar-accent text-foreground"
                : "text-sidebar-foreground hover:text-foreground"
            )}
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Divider */}
      <div className="mx-6 my-4 h-px bg-sidebar-border" />

      {/* Playlist Actions */}
      <div className="px-3 space-y-2">
        <button className="w-full flex items-center gap-4 px-4 py-3 text-sidebar-foreground hover:text-foreground transition-colors rounded-lg">
          <div className="w-6 h-6 rounded bg-sidebar-foreground/20 flex items-center justify-center">
            <PlusCircle className="w-4 h-4" />
          </div>
          <span className="font-medium">Create Playlist</span>
        </button>
        <button className="w-full flex items-center gap-4 px-4 py-3 text-sidebar-foreground hover:text-foreground transition-colors rounded-lg">
          <div className="w-6 h-6 rounded bg-gradient-to-br from-purple-600 to-blue-400 flex items-center justify-center">
            <Heart className="w-3 h-3 text-foreground" />
          </div>
          <span className="font-medium">Liked Songs</span>
        </button>
      </div>

      {/* Divider */}
      <div className="mx-6 my-4 h-px bg-sidebar-border" />

      {/* Playlists */}
      <div className="flex-1 overflow-y-auto px-3 pb-4">
        {playlists.map((playlist) => (
          <button
            key={playlist}
            className="w-full text-left px-4 py-2 text-sm text-sidebar-foreground hover:text-foreground transition-colors truncate"
          >
            {playlist}
          </button>
        ))}
      </div>
    </aside>
  );
};
