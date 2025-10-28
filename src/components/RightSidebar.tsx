import PremiumWidget from "./PremiumWidget";
import LiveWidget from "./LiveWidget";
import NewsWidget from "./NewsWidget";
import { Search } from "lucide-react";

export default function RightSidebar() {
  return (
    <div className="sticky top-0 pt-2 h-screen overflow-y-auto">
      {/* Search Bar */}
      <div className="mb-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-twitter-text-secondary" />
          <input
            type="text"
            placeholder="Search"
            className="w-full bg-twitter-dark-gray text-twitter-text-primary rounded-full py-3 pl-12 pr-4 outline-none focus:outline-twitter-blue focus:outline-2 placeholder-twitter-text-secondary"
          />
        </div>
      </div>

      {/* Widgets */}
      <PremiumWidget />
      <LiveWidget />
      <NewsWidget />

      {/* Footer Links */}
      <div className="text-twitter-text-secondary text-xs px-4 py-3 flex flex-wrap gap-2">
        <a href="#" className="hover:underline">
          Terms of Service
        </a>
        <a href="#" className="hover:underline">
          Privacy Policy
        </a>
        <a href="#" className="hover:underline">
          Cookie Policy
        </a>
        <a href="#" className="hover:underline">
          Accessibility
        </a>
        <a href="#" className="hover:underline">
          Ads info
        </a>
        <a href="#" className="hover:underline">
          More ···
        </a>
        <div className="w-full">© 2025 X Corp.</div>
      </div>
    </div>
  );
}

