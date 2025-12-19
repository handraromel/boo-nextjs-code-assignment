import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?:
    | "primary"
    | "secondary"
    | "outline"
    | "personality"
    | "zodiac"
    | "enneagram";
  className?: string;
}

const Badge: React.FC<BadgeProps> = ({
  children,
  variant = "primary",
  className = "",
}) => {
  const baseStyles =
    "inline-flex items-center justify-center px-2.5 py-1 rounded-full text-xs font-medium";

  const variantStyles = {
    primary: "bg-boo-cyan text-white",
    secondary: "bg-boo-gray text-boo-text",
    outline: "border border-boo-gray text-boo-text",
    personality: "bg-boo-cyan text-white",
    zodiac: "bg-boo-gray text-boo-text",
    enneagram: "bg-boo-cyan text-boo-dark",
  };

  return (
    <span className={`${baseStyles} ${variantStyles[variant]} ${className}`}>
      {children}
    </span>
  );
};

export default Badge;
