import { createContext, useContext, useState, ReactNode } from "react";

export interface Tweet {
  id: string;
  author: {
    name: string;
    username: string;
    avatar: string;
    verified: boolean;
  };
  content: string;
  timestamp: Date;
  stats: {
    replies: number;
    retweets: number;
    likes: number;
    views: number;
  };
  image?: string;
}

interface TwitterContextType {
  tweets: Tweet[];
  likedTweets: Set<string>;
  retweetedTweets: Set<string>;
  bookmarkedTweets: Set<string>;
  postTweet: (content: string) => void;
  toggleLike: (tweetId: string) => void;
  toggleRetweet: (tweetId: string) => void;
  toggleBookmark: (tweetId: string) => void;
}

const TwitterContext = createContext<TwitterContextType | undefined>(undefined);

const initialTweets: Tweet[] = [
  {
    id: "1",
    author: {
      name: "signtill",
      username: "@signtllll",
      avatar: "👤",
      verified: true,
    },
    content:
      "this is very simple. most men don't fall in love that often, so when it happens, it's like an imprint. part ego, part nostalgia, & the largest part being the memory of being seen fully for a brief moment.\n\nthe ex becomes less a person & more a myth of who they were when they were",
    timestamp: new Date(Date.now() - 3600000),
    stats: {
      replies: 14,
      retweets: 18,
      likes: 395,
      views: 23000,
    },
  },
  {
    id: "2",
    author: {
      name: "Showdown",
      username: "@Showdown_TCG",
      avatar: "🎮",
      verified: true,
    },
    content:
      "Monetize your skill in next-gen poker with action cards. Play free now!",
    timestamp: new Date(Date.now() - 7200000),
    stats: {
      replies: 5,
      retweets: 12,
      likes: 89,
      views: 15000,
    },
    image: "ad",
  },
];

export function TwitterProvider({ children }: { children: ReactNode }) {
  const [tweets, setTweets] = useState<Tweet[]>(initialTweets);
  const [likedTweets, setLikedTweets] = useState<Set<string>>(new Set());
  const [retweetedTweets, setRetweetedTweets] = useState<Set<string>>(
    new Set()
  );
  const [bookmarkedTweets, setBookmarkedTweets] = useState<Set<string>>(
    new Set()
  );

  const postTweet = (content: string) => {
    const newTweet: Tweet = {
      id: Date.now().toString(),
      author: {
        name: "Rui",
        username: "@ruiconti",
        avatar: "👨",
        verified: false,
      },
      content,
      timestamp: new Date(),
      stats: {
        replies: 0,
        retweets: 0,
        likes: 0,
        views: 0,
      },
    };
    setTweets([newTweet, ...tweets]);
  };

  const toggleLike = (tweetId: string) => {
    const newLiked = new Set(likedTweets);
    if (newLiked.has(tweetId)) {
      newLiked.delete(tweetId);
      setTweets(
        tweets.map((t) =>
          t.id === tweetId
            ? { ...t, stats: { ...t.stats, likes: t.stats.likes - 1 } }
            : t
        )
      );
    } else {
      newLiked.add(tweetId);
      setTweets(
        tweets.map((t) =>
          t.id === tweetId
            ? { ...t, stats: { ...t.stats, likes: t.stats.likes + 1 } }
            : t
        )
      );
    }
    setLikedTweets(newLiked);
  };

  const toggleRetweet = (tweetId: string) => {
    const newRetweeted = new Set(retweetedTweets);
    if (newRetweeted.has(tweetId)) {
      newRetweeted.delete(tweetId);
      setTweets(
        tweets.map((t) =>
          t.id === tweetId
            ? { ...t, stats: { ...t.stats, retweets: t.stats.retweets - 1 } }
            : t
        )
      );
    } else {
      newRetweeted.add(tweetId);
      setTweets(
        tweets.map((t) =>
          t.id === tweetId
            ? { ...t, stats: { ...t.stats, retweets: t.stats.retweets + 1 } }
            : t
        )
      );
    }
    setRetweetedTweets(newRetweeted);
  };

  const toggleBookmark = (tweetId: string) => {
    const newBookmarked = new Set(bookmarkedTweets);
    if (newBookmarked.has(tweetId)) {
      newBookmarked.delete(tweetId);
    } else {
      newBookmarked.add(tweetId);
    }
    setBookmarkedTweets(newBookmarked);
  };

  return (
    <TwitterContext.Provider
      value={{
        tweets,
        likedTweets,
        retweetedTweets,
        bookmarkedTweets,
        postTweet,
        toggleLike,
        toggleRetweet,
        toggleBookmark,
      }}
    >
      {children}
    </TwitterContext.Provider>
  );
}

export function useTwitter() {
  const context = useContext(TwitterContext);
  if (context === undefined) {
    throw new Error("useTwitter must be used within a TwitterProvider");
  }
  return context;
}
