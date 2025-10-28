import { useState } from "react";
import Sidebar from "./Sidebar";
import Feed from "./Feed";
import RightSidebar from "./RightSidebar";
import MobileNav from "./MobileNav";
import MobileHeader from "./MobileHeader";

export default function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-twitter-black text-twitter-text-primary">
      {/* Mobile Header */}
      <MobileHeader onMenuClick={() => setMobileMenuOpen(true)} />

      {/* Main Container */}
      <div className="max-w-[1280px] mx-auto flex">
        {/* Left Sidebar */}
        <Sidebar
          mobileMenuOpen={mobileMenuOpen}
          onCloseMobileMenu={() => setMobileMenuOpen(false)}
        />

        {/* Center Feed */}
        <main className="flex-1 min-w-0 border-x border-twitter-border max-w-[600px]">
          <Feed />
        </main>

        {/* Right Sidebar */}
        <aside className="hidden xl:block w-[350px] px-4">
          <RightSidebar />
        </aside>
      </div>

      {/* Mobile Bottom Navigation */}
      <MobileNav />

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
    </div>
  );
}

