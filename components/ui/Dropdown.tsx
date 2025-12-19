import {
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
  Transition,
} from "@headlessui/react";
import React from "react";
import { ChevronDownIcon } from "../icons";

interface DropdownOption {
  value: string;
  label: string;
  icon?: React.ReactNode;
}

interface DropdownProps {
  options: DropdownOption[];
  selected?: DropdownOption;
  onSelect?: (option: DropdownOption) => void;
  placeholder?: string;
  className?: string;
  buttonClassName?: string;
}

const Dropdown: React.FC<DropdownProps> = ({
  options,
  selected,
  onSelect,
  placeholder = "Select...",
  className = "",
  buttonClassName = "",
}) => {
  return (
    <Menu as="div" className={`relative ${className}`}>
      <MenuButton
        className={`
          flex items-center gap-2 px-3 py-2 rounded-full
          bg-boo-dark text-boo-text card-shadow
          border-none hover:bg-boo-gray/20
          transition-colors duration-200
          ${buttonClassName}
        `}
      >
        {selected?.icon && <span>{selected.icon}</span>}
        <span>{selected?.label || placeholder}</span>
        <ChevronDownIcon size={16} />
      </MenuButton>

      <Transition
        enter="transition ease-out duration-100"
        enterFrom="transform opacity-0 scale-95"
        enterTo="transform opacity-100 scale-100"
        leave="transition ease-in duration-75"
        leaveFrom="transform opacity-100 scale-100"
        leaveTo="transform opacity-0 scale-95"
      >
        <MenuItems
          className="
            absolute right-0 mt-2 w-56 origin-top-right
            bg-boo-dark-secondary border border-boo-gray rounded-lg
            shadow-lg z-50 max-h-60 overflow-auto
          "
        >
          <div className="py-1">
            {options.map((option) => (
              <MenuItem key={option.value}>
                {({ active }) => (
                  <button
                    onClick={() => onSelect?.(option)}
                    className={`
                      w-full flex items-center gap-2 px-4 py-2 text-left
                      ${active ? "bg-boo-gray text-boo-cyan" : "text-boo-text"}
                      transition-colors duration-150
                    `}
                  >
                    {option.icon && <span>{option.icon}</span>}
                    <span>{option.label}</span>
                  </button>
                )}
              </MenuItem>
            ))}
          </div>
        </MenuItems>
      </Transition>
    </Menu>
  );
};

export default Dropdown;
