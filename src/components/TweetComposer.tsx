import { useState } from "react";
import { Image, Smile, Calendar, MapPin, BarChart3, Globe } from "lucide-react";
import { useTwitter } from "../context/TwitterContext";

export default function TweetComposer() {
  const [content, setContent] = useState("");
  const { postTweet } = useTwitter();
  const maxLength = 280;

  const handlePost = () => {
    if (content.trim() && content.length <= maxLength) {
      postTweet(content);
      setContent("");
    }
  };

  const isOverLimit = content.length > maxLength;
  const percentage = (content.length / maxLength) * 100;

  return (
    <div className="border-b border-twitter-border p-4">
      <div className="flex gap-3">
        {/* Avatar */}
        <div className="w-10 h-10 rounded-full bg-twitter-dark-gray flex items-center justify-center text-xl flex-shrink-0">
          👨
        </div>

        {/* Input Area */}
        <div className="flex-1">
          {/* Everyone can reply button */}
          <button className="flex items-center gap-1 text-twitter-blue text-sm mb-2 hover:bg-twitter-hover-overlay rounded-full px-2 py-1 -ml-2">
            <Globe className="w-4 h-4" />
            <span>Everyone can reply</span>
          </button>

          {/* Textarea */}
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's happening?"
            className="w-full bg-transparent text-xl text-twitter-text-primary placeholder-twitter-text-secondary outline-none min-h-[120px]"
          />

          {/* Toolbar */}
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-twitter-border">
            <div className="flex items-center gap-1">
              <button className="p-2 hover:bg-twitter-hover-overlay rounded-full transition-colors text-twitter-blue">
                <Image className="w-5 h-5" />
              </button>
              <button className="p-2 hover:bg-twitter-hover-overlay rounded-full transition-colors text-twitter-blue">
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5"
                  fill="currentColor"
                >
                  <path d="M3 5.5C3 4.119 4.119 3 5.5 3h13C19.881 3 21 4.119 21 5.5v13c0 1.381-1.119 2.5-2.5 2.5h-13C4.119 21 3 19.881 3 18.5v-13zM5.5 5c-.276 0-.5.224-.5.5v13c0 .276.224.5.5.5h13c.276 0 .5-.224.5-.5v-13c0-.276-.224-.5-.5-.5h-13zM18 10.711V9.25h-3.74v5.5h1.44v-1.719h1.7V11.57h-1.7v-.859H18zM11.79 9.25h1.44v5.5h-1.44v-5.5zm-3.07 1.375c.34 0 .77.172 1.02.43l1.03-.86c-.51-.601-1.28-.945-2.05-.945C7.19 9.25 6 10.453 6 12s1.19 2.75 2.72 2.75c.85 0 1.54-.344 2.05-.945v-2.005H8.38v1.11H9.4v.175c-.16.288-.503.516-.84.516-.719 0-1.31-.638-1.31-1.426 0-.788.591-1.426 1.31-1.426z" />
                </svg>
              </button>
              <button className="p-2 hover:bg-twitter-hover-overlay rounded-full transition-colors text-twitter-blue">
                <BarChart3 className="w-5 h-5" />
              </button>
              <button className="p-2 hover:bg-twitter-hover-overlay rounded-full transition-colors text-twitter-blue">
                <Smile className="w-5 h-5" />
              </button>
              <button className="p-2 hover:bg-twitter-hover-overlay rounded-full transition-colors text-twitter-blue">
                <Calendar className="w-5 h-5" />
              </button>
              <button className="p-2 hover:bg-twitter-hover-overlay rounded-full transition-colors text-twitter-blue">
                <MapPin className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center gap-3">
              {/* Character counter */}
              {content.length > 0 && (
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5" viewBox="0 0 20 20">
                    <circle
                      cx="10"
                      cy="10"
                      r="8"
                      fill="none"
                      stroke="#2f3336"
                      strokeWidth="2"
                    />
                    <circle
                      cx="10"
                      cy="10"
                      r="8"
                      fill="none"
                      stroke={
                        isOverLimit
                          ? "#f4212e"
                          : percentage > 90
                          ? "#ffd400"
                          : "#1d9bf0"
                      }
                      strokeWidth="2"
                      strokeDasharray={`${(percentage * 50.27) / 100} 50.27`}
                      transform="rotate(-90 10 10)"
                    />
                  </svg>
                  {isOverLimit && (
                    <span className="text-sm text-[#f4212e]">
                      {content.length - maxLength}
                    </span>
                  )}
                </div>
              )}

              {/* Post button */}
              <button
                onClick={handlePost}
                disabled={!content.trim() || isOverLimit}
                className="bg-twitter-blue hover:bg-twitter-blue-hover text-white font-bold rounded-full px-4 py-1.5 text-sm disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Post
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

