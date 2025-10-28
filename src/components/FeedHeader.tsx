import { useState } from "react";

export default function FeedHeader() {
  const [activeTab, setActiveTab] = useState("for-you");

  const tabs = [
    { id: "for-you", label: "For you" },
    { id: "following", label: "Following" },
    { id: "solana", label: "Solana NFTs" },
    { id: "developers", label: "C and Assembly Developers" },
  ];

  return (
    <div className="sticky top-0 bg-twitter-black/80 backdrop-blur-md z-10 border-b border-twitter-border">
      <div className="flex">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 px-4 py-4 hover:bg-twitter-dark-gray transition-colors relative ${
              activeTab === tab.id ? "font-bold" : "text-twitter-text-secondary"
            }`}
          >
            <span className="text-sm">{tab.label}</span>
            {activeTab === tab.id && (
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-twitter-blue rounded-full" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

