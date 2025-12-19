import React from "react";
import { SearchIcon } from "../icons";

interface SearchBarProps {
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = "Search",
  value,
  onChange,
  className = "",
}) => {
  return (
    <div className={`relative flex items-center flex-1 ${className}`}>
      <SearchIcon
        className="absolute left-4 text-boo-text-secondary"
        size={18}
      />
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="
          w-full bg-boo-dark text-boo-text rounded-full
          border-none focus:outline-none focus:ring-1 focus:ring-boo-cyan
          transition-all duration-200
          pl-11 pr-4 py-1.5 text-sm
          placeholder:text-boo-text-secondary
          card-shadow hover:shadow-cyan-glow
        "
      />
    </div>
  );
};

export default SearchBar;
