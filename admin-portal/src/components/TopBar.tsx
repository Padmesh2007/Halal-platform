import { Search } from "lucide-react";

const TopBar = () => {
  return (
    <header className="sticky top-0 z-30 glass-strong rounded-2xl mb-6 px-6 py-4 flex items-center">
      <div className="relative flex-1 max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          placeholder="Search anything..."
          className="w-full h-10 pl-10 pr-4 rounded-lg bg-muted/30 border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none neon-input transition-all text-sm"
        />
      </div>
    </header>
  );
};

export default TopBar;
