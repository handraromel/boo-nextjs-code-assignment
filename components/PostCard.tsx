import Image from "next/image";
import React from "react";
import { Post } from "../types";
import {
  AwardIcon,
  BookmarkIcon,
  CommentIcon,
  HeartFilledIcon,
  MoreIcon,
  ReplyIcon,
  ShareIcon,
} from "./icons";
import { Avatar, Badge } from "./ui";

interface PostCardProps {
  post: Post;
}

const PostCard: React.FC<PostCardProps> = ({ post }) => {
  const {
    user,
    content,
    likesCount,
    commentsCount,
    createdAt,
    awards,
    hasImage,
    imageUrl,
  } = post;

  return (
    <div className="bg-boo-dark rounded-xl p-4 card-shadow hover-scale">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-start gap-3">
          <Avatar
            src={user.avatar}
            alt={user.name}
            fallback={user.name}
            size="lg"
          />

          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-medium text-boo-text">{user.name}</span>
              {user.isVerified && <span className="text-yellow-500">🎖️</span>}
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant="personality">{user.personalityType}</Badge>
              <Badge variant="zodiac">{user.zodiacSign}</Badge>
              <Badge variant="enneagram">{user.enneagramType}</Badge>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 text-boo-text-secondary">
          <span className="text-sm">{createdAt}</span>
          <button className="p-1 hover:text-boo-cyan transition-colors">
            <MoreIcon size={18} />
          </button>
        </div>
      </div>

      {/* Awards */}
      {awards && awards.length > 0 && (
        <div className="flex items-center gap-2 mb-3 text-boo-text-secondary">
          <AwardIcon size={16} />
          <span className="text-sm">{awards.join(", ")}</span>
        </div>
      )}

      {/* Content */}
      <p className="text-boo-text mb-4">{content}</p>

      {/* Image */}
      {hasImage && imageUrl && (
        <div className="mb-4 rounded-lg overflow-hidden relative w-full h-96">
          <Image
            src={imageUrl}
            alt="Post attachment"
            fill
            className="object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
            }}
          />
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center gap-6">
        <button className="flex items-center gap-2 text-boo-text-secondary hover:text-boo-cyan transition-colors">
          <HeartFilledIcon size={18} />
          <span className="text-sm">{likesCount}</span>
        </button>

        <button className="flex items-center gap-2 text-boo-text-secondary hover:text-boo-cyan transition-colors">
          <CommentIcon size={18} />
          <span className="text-sm">{commentsCount}</span>
        </button>

        <button className="text-boo-text-secondary hover:text-boo-cyan transition-colors">
          <ReplyIcon size={18} />
        </button>

        <button className="text-boo-text-secondary hover:text-boo-cyan transition-colors">
          <ShareIcon size={18} />
        </button>

        <button className="text-boo-text-secondary hover:text-boo-cyan transition-colors">
          <BookmarkIcon size={18} />
        </button>

        <span className="ml-auto text-sm text-boo-text-secondary hover:text-boo-cyan cursor-pointer transition-colors">
          Reply
        </span>
      </div>
    </div>
  );
};

export default PostCard;
