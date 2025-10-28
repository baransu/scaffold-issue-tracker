import {
  Home,
  Search,
  Bell,
  Mail,
  Sparkles,
  List,
  Bookmark,
  Users,
  Zap,
  User,
  MoreHorizontal,
  X,
} from "lucide-react";

interface SidebarProps {
  mobileMenuOpen: boolean;
  onCloseMobileMenu: () => void;
}

export default function Sidebar({
  mobileMenuOpen,
  onCloseMobileMenu,
}: SidebarProps) {
  const menuItems = [
    { icon: Home, label: "Home", active: true },
    { icon: Search, label: "Explore" },
    { icon: Bell, label: "Notifications" },
    { icon: Mail, label: "Messages" },
    { icon: Sparkles, label: "Grok" },
    { icon: List, label: "Lists" },
    { icon: Bookmark, label: "Bookmarks" },
    { icon: Users, label: "Communities" },
    { icon: Zap, label: "Premium" },
    { icon: User, label: "Profile" },
    { icon: MoreHorizontal, label: "More" },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-[68px] lg:w-[240px] xl:w-[275px] h-screen sticky top-0 px-2">
        {/* Logo */}
        <div className="p-3 mb-2">
          <div className="w-8 h-8 flex items-center justify-center">
            <X className="w-7 h-7" />
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1">
          {menuItems.map((item) => (
            <button
              key={item.label}
              className={`w-full flex items-center gap-5 px-3 py-3 rounded-full hover:bg-twitter-dark-gray transition-colors ${
                item.active ? "font-bold" : ""
              }`}
            >
              <item.icon
                className="w-6 h-6"
                strokeWidth={item.active ? 2.5 : 2}
              />
              <span className="hidden lg:block text-xl">{item.label}</span>
            </button>
          ))}

          {/* Post Button */}
          <button className="w-full mt-4 bg-twitter-blue hover:bg-twitter-blue-hover text-white font-bold rounded-full py-3 px-6 transition-colors hidden lg:block">
            Post
          </button>
          <button className="w-12 h-12 mt-4 bg-twitter-blue hover:bg-twitter-blue-hover text-white font-bold rounded-full flex items-center justify-center lg:hidden mx-auto">
            <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
              <path d="M23 3c-6.62-.1-10.38 2.421-13.05 6.03C7.29 12.61 6 17.331 6 22h2c0-1.007.07-2.012.19-3H12c4.1 0 7.48-3.082 7.94-7.054C22.79 10.147 23.17 6.359 23 3zm-7 8h-1.5v2H16c.63-.016 1.2-.08 1.72-.188C16.95 15.24 14.68 17 12 17H8.55c.57-2.512 1.57-4.851 3-6.78 2.16-2.912 5.29-4.911 9.45-5.187C20.95 8.079 19.9 11 16 11zM4 9V6H1V4h3V1h2v3h3v2H6v3H4z" />
            </svg>
          </button>
        </nav>

        {/* Profile Section */}
        <button className="flex items-center gap-3 p-3 rounded-full hover:bg-twitter-dark-gray transition-colors mb-4 w-full">
          <div className="w-10 h-10 rounded-full bg-twitter-dark-gray flex items-center justify-center text-xl">
            👨
          </div>
          <div className="hidden lg:flex flex-1 items-center justify-between">
            <div className="text-left">
              <div className="font-bold text-sm">Rui</div>
              <div className="text-twitter-text-secondary text-sm">
                @ruiconti
              </div>
            </div>
            <MoreHorizontal className="w-5 h-5" />
          </div>
        </button>
      </aside>

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-[280px] bg-twitter-black z-50 transform transition-transform duration-300 md:hidden ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full p-4">
          {/* Profile Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="w-10 h-10 rounded-full bg-twitter-dark-gray flex items-center justify-center text-xl">
              👨
            </div>
            <button onClick={onCloseMobileMenu} className="p-2">
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="mb-4">
            <div className="font-bold">Rui</div>
            <div className="text-twitter-text-secondary text-sm">@ruiconti</div>
          </div>

          {/* Navigation Items */}
          <nav className="flex-1">
            {menuItems.map((item) => (
              <button
                key={item.label}
                className={`w-full flex items-center gap-5 px-3 py-3 rounded-full hover:bg-twitter-dark-gray transition-colors ${
                  item.active ? "font-bold" : ""
                }`}
              >
                <item.icon
                  className="w-6 h-6"
                  strokeWidth={item.active ? 2.5 : 2}
                />
                <span className="text-xl">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
}

