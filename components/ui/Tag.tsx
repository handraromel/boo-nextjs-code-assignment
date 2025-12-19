import React from "react";

interface TagProps {
  children: React.ReactNode;
  onClick?: () => void;
  active?: boolean;
  className?: string;
}

const Tag: React.FC<TagProps> = ({
  children,
  onClick,
  active = false,
  className = "",
}) => {
  return (
    <button
      onClick={onClick}
      className={`
        px-3 py-1.5 rounded-full text-sm font-medium
        transition-all duration-200
        ${
          active
            ? "bg-boo-cyan text-white"
            : "bg-boo-dark-tertiary text-boo-text hover:bg-boo-gray"
        }
        ${className}
      `}
    >
      {children}
    </button>
  );
};

export default Tag;
