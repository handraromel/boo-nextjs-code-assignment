import React, { useEffect, useState } from "react";
import { Post } from "../types";
import PostCard from "./PostCard";
import { Tag } from "./ui";

type SortOption = "best" | "new";

const PostsList: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState<SortOption>("best");

  useEffect(() => {
    fetch("/api/posts")
      .then((res) => res.json())
      .then((data) => {
        setPosts(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const sortedPosts = [...posts].sort((a, b) => {
    if (sortBy === "best") {
      return b.likesCount - a.likesCount;
    }
    return 0; // For 'new', we'd typically sort by date
  });

  if (loading) {
    return (
      <div className="space-y-4 mt-6">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="bg-boo-dark rounded-xl p-4 animate-pulse card-shadow"
          >
            <div className="flex items-start gap-3 mb-4">
              <div className="w-12 h-12 bg-boo-gray rounded-full" />
              <div className="flex-1">
                <div className="h-5 bg-boo-gray rounded w-24 mb-2" />
                <div className="flex gap-2">
                  <div className="h-5 bg-boo-gray rounded w-12" />
                  <div className="h-5 bg-boo-gray rounded w-16" />
                  <div className="h-5 bg-boo-gray rounded w-10" />
                </div>
              </div>
            </div>
            <div className="h-4 bg-boo-gray rounded w-full mb-2" />
            <div className="h-4 bg-boo-gray rounded w-3/4" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div>
      {/* Sort Options */}
      <div className="flex items-center justify-center gap-3 my-6">
        <Tag active={sortBy === "best"} onClick={() => setSortBy("best")}>
          best
        </Tag>
        <Tag active={sortBy === "new"} onClick={() => setSortBy("new")}>
          new
        </Tag>
      </div>

      {/* Posts List */}
      <div className="space-y-4">
        {sortedPosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
};

export default PostsList;
