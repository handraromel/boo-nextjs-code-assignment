import React from "react";

interface TextInputProps {
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  type?: string;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
}

const TextInput: React.FC<TextInputProps> = ({
  placeholder = "",
  value,
  onChange,
  className = "",
  type = "text",
  icon,
  iconPosition = "left",
}) => {
  return (
    <div className={`relative flex items-center ${className}`}>
      {icon && iconPosition === "left" && (
        <span className="absolute left-3 text-boo-text-secondary">{icon}</span>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`
          w-full bg-boo-dark-secondary text-boo-text rounded-full
          border border-boo-gray focus:border-boo-cyan focus:outline-none
          transition-colors duration-200
          ${icon && iconPosition === "left" ? "pl-10 pr-4" : ""}
          ${icon && iconPosition === "right" ? "pl-4 pr-10" : ""}
          ${!icon ? "px-4" : ""}
          py-2
        `}
      />
      {icon && iconPosition === "right" && (
        <span className="absolute right-3 text-boo-text-secondary">{icon}</span>
      )}
    </div>
  );
};

export default TextInput;
