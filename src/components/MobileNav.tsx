import { Home, Search, Bell, Mail } from "lucide-react";

export default function MobileNav() {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-twitter-black border-t border-twitter-border z-30">
      <div className="flex items-center justify-around py-2">
        <button className="p-3 hover:bg-twitter-dark-gray rounded-full transition-colors">
          <Home className="w-6 h-6" strokeWidth={2.5} />
        </button>
        <button className="p-3 hover:bg-twitter-dark-gray rounded-full transition-colors">
          <Search className="w-6 h-6" />
        </button>
        <button className="p-3 hover:bg-twitter-dark-gray rounded-full transition-colors">
          <Bell className="w-6 h-6" />
        </button>
        <button className="p-3 hover:bg-twitter-dark-gray rounded-full transition-colors">
          <Mail className="w-6 h-6" />
        </button>
      </div>
    </nav>
  );
}

