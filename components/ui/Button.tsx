import React from "react";

interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
  disabled = false,
  type = "button",
}) => {
  const baseStyles =
    "font-medium rounded-full transition-all duration-200 inline-flex items-center justify-center";

  const variantStyles = {
    primary: "bg-boo-cyan text-white hover:bg-boo-cyan-hover",
    secondary: "bg-boo-gray text-boo-text hover:bg-boo-gray-light",
    ghost: "bg-transparent text-boo-text hover:bg-boo-gray",
    outline:
      "bg-transparent border border-boo-gray text-boo-text hover:border-boo-cyan hover:text-boo-cyan",
  };

  const sizeStyles = {
    sm: "px-3 py-1 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg",
  };

  const disabledStyles = disabled
    ? "opacity-50 cursor-not-allowed"
    : "cursor-pointer";

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${disabledStyles} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
