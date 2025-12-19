import React, { useEffect, useState } from "react";
import { Question as QuestionType } from "../types";
import { BackIcon, CommentIcon, HeartFilledIcon, ShareIcon } from "./icons";
import { Tag } from "./ui";

const QuestionSection: React.FC = () => {
  const [question, setQuestion] = useState<QuestionType | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/question")
      .then((res) => res.json())
      .then((data) => {
        setQuestion(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="animate-pulse">
        <div className="h-8 bg-boo-gray rounded w-32 mx-auto mb-4" />
        <div className="bg-boo-dark rounded-xl p-6 card-shadow">
          <div className="h-4 bg-boo-gray rounded w-32 mb-3" />
          <div className="h-6 bg-boo-gray rounded w-full mb-2" />
          <div className="h-6 bg-boo-gray rounded w-3/4 mb-4" />
          <div className="flex gap-4">
            <div className="h-4 bg-boo-gray rounded w-16" />
            <div className="h-4 bg-boo-gray rounded w-16" />
          </div>
        </div>
      </div>
    );
  }

  if (!question) return null;

  return (
    <div>
      {/* Header with back button and tag */}
      <div className="flex items-center justify-between mb-4">
        <button className="p-2 rounded-full bg-boo-dark hover:bg-boo-gray transition-colors card-shadow">
          <BackIcon size={20} className="text-boo-text" />
        </button>
        <Tag active>#questions</Tag>
        <div className="w-10" /> {/* Spacer for centering */}
      </div>

      {/* Question Card */}
      <div className="bg-boo-dark rounded-xl p-6 card-shadow">
        <div className="flex justify-between items-start mb-2">
          <span className="text-sm text-boo-text-secondary">
            {question.category}
          </span>
          <span className="text-sm text-boo-text-secondary">
            {question.date}
          </span>
        </div>

        <h1 className="text-xl font-bold text-boo-text mb-4">
          {question.title}
        </h1>

        <div className="flex items-center gap-6">
          <button className="flex items-center gap-2 text-boo-text-secondary hover:text-boo-cyan transition-colors">
            <HeartFilledIcon size={18} />
            <span className="text-sm">{question.likesCount}</span>
          </button>
          <button className="flex items-center gap-2 text-boo-text-secondary hover:text-boo-cyan transition-colors">
            <CommentIcon size={18} />
            <span className="text-sm">{question.commentsCount}</span>
          </button>
          <button className="text-boo-text-secondary hover:text-boo-cyan transition-colors">
            <ShareIcon size={18} />
          </button>
          <span className="ml-auto text-sm text-boo-cyan hover:underline cursor-pointer">
            Comment
          </span>
        </div>
      </div>
    </div>
  );
};

export default QuestionSection;
