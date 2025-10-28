import FeedHeader from "./FeedHeader";
import TweetComposer from "./TweetComposer";
import Tweet from "./Tweet";
import { useTwitter } from "../context/TwitterContext";

export default function Feed() {
  const { tweets } = useTwitter();

  return (
    <div className="min-h-screen">
      <FeedHeader />
      <TweetComposer />

      {/* Show posts divider */}
      <div className="border-y border-twitter-border">
        <button className="w-full py-3 text-twitter-blue text-sm hover:bg-twitter-hover-overlay transition-colors">
          Show 34 posts
        </button>
      </div>

      {/* Tweets */}
      <div>
        {tweets.map((tweet) => (
          <Tweet key={tweet.id} tweet={tweet} />
        ))}
      </div>
    </div>
  );
}

