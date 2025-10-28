import { Menu } from "lucide-react";

interface MobileHeaderProps {
  onMenuClick: () => void;
}

export default function MobileHeader({ onMenuClick }: MobileHeaderProps) {
  return (
    <header className="md:hidden sticky top-0 bg-twitter-black/80 backdrop-blur-md z-30 border-b border-twitter-border">
      <div className="flex items-center justify-between p-4">
        <button
          onClick={onMenuClick}
          className="p-2 -ml-2 hover:bg-twitter-dark-gray rounded-full transition-colors"
        >
          <div className="w-8 h-8 rounded-full bg-twitter-dark-gray flex items-center justify-center text-lg">
            👨
          </div>
        </button>

        <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>

        <button className="p-2 -mr-2">
          <Menu className="w-6 h-6" />
        </button>
      </div>
    </header>
  );
}

