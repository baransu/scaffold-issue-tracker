import {
  MessageCircle,
  Repeat2,
  Heart,
  BarChart2,
  Bookmark,
  Share,
  MoreHorizontal,
} from "lucide-react";
import { useTwitter, Tweet as TweetType } from "../context/TwitterContext";

interface TweetProps {
  tweet: TweetType;
}

export default function Tweet({ tweet }: TweetProps) {
  const {
    likedTweets,
    retweetedTweets,
    bookmarkedTweets,
    toggleLike,
    toggleRetweet,
    toggleBookmark,
  } = useTwitter();

  const isLiked = likedTweets.has(tweet.id);
  const isRetweeted = retweetedTweets.has(tweet.id);
  const isBookmarked = bookmarkedTweets.has(tweet.id);

  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`.replace(".0K", "K");
    }
    return num.toString();
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));

    if (hours < 1) return "now";
    if (hours < 24) return `${hours}h`;
    const days = Math.floor(hours / 24);
    if (days === 1) return "1 day ago";
    return `${days} days ago`;
  };

  return (
    <article className="border-b border-twitter-border p-4 hover:bg-twitter-dark-gray/30 transition-colors cursor-pointer">
      <div className="flex gap-3">
        {/* Avatar */}
        <div className="w-10 h-10 rounded-full bg-twitter-dark-gray flex items-center justify-center text-xl flex-shrink-0">
          {tweet.author.avatar}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="flex items-center gap-1 mb-1">
            <span className="font-bold hover:underline">
              {tweet.author.name}
            </span>
            {tweet.author.verified && (
              <svg
                viewBox="0 0 22 22"
                className="w-5 h-5 text-twitter-blue fill-current"
              >
                <path d="M20.396 11c-.018-.646-.215-1.275-.57-1.816-.354-.54-.852-.972-1.438-1.246.223-.607.27-1.264.14-1.897-.131-.634-.437-1.218-.882-1.687-.47-.445-1.053-.75-1.687-.882-.633-.13-1.29-.083-1.897.14-.273-.587-.704-1.086-1.245-1.44S11.647 1.62 11 1.604c-.646.017-1.273.213-1.813.568s-.969.854-1.24 1.44c-.608-.223-1.267-.272-1.902-.14-.635.13-1.22.436-1.69.882-.445.47-.749 1.055-.878 1.688-.13.633-.08 1.29.144 1.896-.587.274-1.087.705-1.443 1.245-.356.54-.555 1.17-.574 1.817.02.647.218 1.276.574 1.817.356.54.856.972 1.443 1.245-.224.606-.274 1.263-.144 1.896.13.634.433 1.218.877 1.688.47.443 1.054.747 1.687.878.633.132 1.29.084 1.897-.136.274.586.705 1.084 1.246 1.439.54.354 1.17.551 1.816.569.647-.016 1.276-.213 1.817-.567s.972-.854 1.245-1.44c.604.239 1.266.296 1.903.164.636-.132 1.22-.447 1.68-.907.46-.46.776-1.044.908-1.681s.075-1.299-.165-1.903c.586-.274 1.084-.705 1.439-1.246.354-.54.551-1.17.569-1.816zM9.662 14.85l-3.429-3.428 1.293-1.302 2.072 2.072 4.4-4.794 1.347 1.246z" />
              </svg>
            )}
            <span className="text-twitter-text-secondary">
              {tweet.author.username}
            </span>
            <span className="text-twitter-text-secondary">·</span>
            <span className="text-twitter-text-secondary">
              {formatTime(tweet.timestamp)}
            </span>
            <button className="ml-auto p-1 hover:bg-twitter-blue/10 rounded-full transition-colors">
              <MoreHorizontal className="w-5 h-5 text-twitter-text-secondary" />
            </button>
          </div>

          {/* Tweet Text */}
          <p className="text-twitter-text-primary whitespace-pre-wrap mb-3">
            {tweet.content}
          </p>

          {/* Ad Image for Showdown tweet */}
          {tweet.image === "ad" && (
            <div className="mb-3 rounded-2xl overflow-hidden border border-twitter-border bg-gradient-to-br from-red-900 to-black">
              <div className="p-8 text-center">
                <div className="text-6xl font-bold text-red-600 mb-2">
                  POKER REINVENTED
                </div>
                <div className="text-2xl text-white">Next-Gen Action Cards</div>
              </div>
            </div>
          )}

          {/* Engagement Buttons */}
          <div className="flex items-center justify-between max-w-md mt-2">
            {/* Reply */}
            <button className="flex items-center gap-1 group">
              <div className="p-2 rounded-full group-hover:bg-twitter-blue/10 transition-colors">
                <MessageCircle className="w-4 h-4 text-twitter-text-secondary group-hover:text-twitter-blue transition-colors" />
              </div>
              <span className="text-sm text-twitter-text-secondary group-hover:text-twitter-blue transition-colors">
                {tweet.stats.replies > 0
                  ? formatNumber(tweet.stats.replies)
                  : ""}
              </span>
            </button>

            {/* Retweet */}
            <button
              onClick={() => toggleRetweet(tweet.id)}
              className="flex items-center gap-1 group"
            >
              <div className="p-2 rounded-full group-hover:bg-twitter-green-hover transition-colors">
                <Repeat2
                  className={`w-4 h-4 transition-colors ${
                    isRetweeted
                      ? "text-twitter-green"
                      : "text-twitter-text-secondary group-hover:text-twitter-green"
                  }`}
                />
              </div>
              <span
                className={`text-sm transition-colors ${
                  isRetweeted
                    ? "text-twitter-green"
                    : "text-twitter-text-secondary group-hover:text-twitter-green"
                }`}
              >
                {tweet.stats.retweets > 0
                  ? formatNumber(tweet.stats.retweets)
                  : ""}
              </span>
            </button>

            {/* Like */}
            <button
              onClick={() => toggleLike(tweet.id)}
              className="flex items-center gap-1 group"
            >
              <div className="p-2 rounded-full group-hover:bg-twitter-pink-hover transition-colors">
                <Heart
                  className={`w-4 h-4 transition-colors ${
                    isLiked
                      ? "text-twitter-pink fill-twitter-pink"
                      : "text-twitter-text-secondary group-hover:text-twitter-pink"
                  }`}
                />
              </div>
              <span
                className={`text-sm transition-colors ${
                  isLiked
                    ? "text-twitter-pink"
                    : "text-twitter-text-secondary group-hover:text-twitter-pink"
                }`}
              >
                {tweet.stats.likes > 0 ? formatNumber(tweet.stats.likes) : ""}
              </span>
            </button>

            {/* Views */}
            <button className="flex items-center gap-1 group">
              <div className="p-2 rounded-full group-hover:bg-twitter-blue/10 transition-colors">
                <BarChart2 className="w-4 h-4 text-twitter-text-secondary group-hover:text-twitter-blue transition-colors" />
              </div>
              <span className="text-sm text-twitter-text-secondary group-hover:text-twitter-blue transition-colors">
                {formatNumber(tweet.stats.views)}
              </span>
            </button>

            {/* Bookmark & Share */}
            <div className="flex items-center">
              <button
                onClick={() => toggleBookmark(tweet.id)}
                className="group"
              >
                <div className="p-2 rounded-full group-hover:bg-twitter-blue/10 transition-colors">
                  <Bookmark
                    className={`w-4 h-4 transition-colors ${
                      isBookmarked
                        ? "text-twitter-blue fill-twitter-blue"
                        : "text-twitter-text-secondary group-hover:text-twitter-blue"
                    }`}
                  />
                </div>
              </button>
              <button className="group">
                <div className="p-2 rounded-full group-hover:bg-twitter-blue/10 transition-colors">
                  <Share className="w-4 h-4 text-twitter-text-secondary group-hover:text-twitter-blue transition-colors" />
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

