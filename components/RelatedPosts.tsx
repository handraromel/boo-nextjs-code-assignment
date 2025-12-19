import React, { useEffect, useState } from "react";
import { RelatedPost } from "../types";
import { CommentIcon, HeartFilledIcon, ShareIcon } from "./icons";

const RelatedPosts: React.FC = () => {
  const [relatedPosts, setRelatedPosts] = useState<RelatedPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/related-posts")
      .then((res) => res.json())
      .then((data) => {
        setRelatedPosts(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div>
        <h2 className="text-xl font-bold text-boo-text mb-4">Related Posts</h2>
        <div className="space-y-3">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="bg-boo-dark rounded-xl p-4 animate-pulse card-shadow"
            >
              <div className="h-4 bg-boo-gray rounded w-24 mb-2" />
              <div className="h-5 bg-boo-gray rounded w-full mb-2" />
              <div className="h-5 bg-boo-gray rounded w-3/4 mb-3" />
              <div className="flex gap-4">
                <div className="h-4 bg-boo-gray rounded w-12" />
                <div className="h-4 bg-boo-gray rounded w-12" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-xl font-bold text-boo-text mb-4">Related Posts</h2>
      <div className="space-y-3">
        {relatedPosts.map((post) => (
          <a
            key={post.id}
            href={`/questions/${post.id}`}
            className="block bg-boo-dark rounded-xl p-4 card-shadow hover-scale"
          >
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs text-boo-text-secondary">
                {post.category}
              </span>
              <span className="text-xs text-boo-text-secondary">
                {post.date}
              </span>
            </div>

            <h3 className="text-boo-text font-medium mb-3 line-clamp-2">
              {post.title}
            </h3>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5 text-boo-text-secondary">
                <HeartFilledIcon size={16} />
                <span className="text-sm">{post.likesCount}</span>
              </div>
              <div className="flex items-center gap-1.5 text-boo-text-secondary">
                <CommentIcon size={16} />
                <span className="text-sm">{post.commentsCount}</span>
              </div>
              <div className="text-boo-text-secondary">
                <ShareIcon size={16} />
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default RelatedPosts;
