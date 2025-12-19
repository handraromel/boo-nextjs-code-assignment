import React, { useState } from "react";
import { EmojiIcon, GifIcon, SendIcon } from "./icons";

interface CommentInputProps {
  onSubmit?: (comment: string) => void;
}

const CommentInput: React.FC<CommentInputProps> = ({ onSubmit }) => {
  const [comment, setComment] = useState("");

  const handleSubmit = () => {
    if (comment.trim()) {
      onSubmit?.(comment);
      setComment("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="bg-boo-dark rounded-xl p-4 mt-4 card-shadow comment-input-wrapper">
      <div className="mb-3">
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Comment"
          className="w-full bg-transparent text-boo-text placeholder:text-boo-text-secondary resize-none focus:outline-none min-h-[60px]"
          rows={2}
        />
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button className="p-2 text-boo-text-secondary hover:text-boo-cyan transition-colors">
            <EmojiIcon size={22} />
          </button>
          <button className="p-1.5 text-boo-text-secondary hover:text-boo-cyan transition-colors border border-boo-gray rounded">
            <GifIcon size={20} />
          </button>
        </div>

        <button
          onClick={handleSubmit}
          disabled={!comment.trim()}
          className={`p-2 rounded-full transition-colors ${
            comment.trim()
              ? "text-boo-cyan hover:bg-boo-cyan/20"
              : "text-boo-text-secondary cursor-not-allowed"
          }`}
        >
          <SendIcon size={22} />
        </button>
      </div>
    </div>
  );
};

export default CommentInput;
