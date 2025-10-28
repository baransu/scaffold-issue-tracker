import { X } from "lucide-react";

export default function NewsWidget() {
  const newsItems = [
    {
      category: "Sports",
      title:
        "Austin Reaves Drops Career-High 51 Points in Lakers' Victory Over Kings",
      time: "17 hours ago",
      posts: "105.6K posts",
    },
    {
      category: "Sports",
      title:
        "Jordan Love's Record Performance Leads Packers to 35-25 Win Over Steelers, Ends ...",
      time: "17 hours ago",
      posts: "34.2K posts",
    },
    {
      category: "Sports",
      title:
        "Real Madrid Edges Barcelona 2-1 in Tense El Clásico, Extends La Liga Lead to Five Points",
      time: "1 day ago",
      posts: "772.8K posts",
    },
  ];

  return (
    <div className="bg-twitter-dark-gray rounded-2xl mb-4">
      <div className="p-4 flex items-center justify-between border-b border-twitter-border">
        <h2 className="text-xl font-bold">Today&apos;s News</h2>
        <button className="p-1 hover:bg-twitter-blue/10 rounded-full transition-colors">
          <X className="w-5 h-5" />
        </button>
      </div>

      {newsItems.map((item, index) => (
        <div
          key={index}
          className="p-4 hover:bg-twitter-black/30 transition-colors cursor-pointer border-b border-twitter-border last:border-b-0"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <div className="flex items-center gap-1">
                  <div className="w-5 h-5 rounded-full bg-twitter-border" />
                  <div className="w-5 h-5 rounded-full bg-twitter-border -ml-2" />
                  <div className="w-5 h-5 rounded-full bg-twitter-border -ml-2" />
                </div>
              </div>
              <div className="text-twitter-text-secondary text-xs mb-1">
                {item.time} · {item.category} · {item.posts}
              </div>
              <div className="font-bold text-sm leading-tight">
                {item.title}
              </div>
            </div>
          </div>
        </div>
      ))}

      <button className="w-full p-4 text-twitter-blue text-sm hover:bg-twitter-black/30 transition-colors text-left rounded-b-2xl">
        Show more
      </button>
    </div>
  );
}

