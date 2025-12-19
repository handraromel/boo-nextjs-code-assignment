import React from "react";
import Footer from "./Footer";
import Navbar from "./Navbar";

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
  activeNavItem?: string;
  collapsed?: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({
  isOpen = false,
  onClose,
  activeNavItem = "home",
  collapsed = true,
}) => {
  // On desktop: collapsed shows icons only, expanded shows icons + text
  // On mobile: isOpen controls visibility
  const showText = !collapsed;

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 h-full bg-boo-dark
          z-50
          transform transition-all duration-300 ease-in-out
          lg:translate-x-0 lg:static lg:z-auto lg:h-auto
          flex flex-col
          ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
          ${showText ? "w-56" : "w-14"}
        `}
      >
        {/* Navigation */}
        <div className="py-4">
          <Navbar activeItem={activeNavItem} collapsed={!showText} />
        </div>

        {/* Spacer to push footer to bottom */}
        <div className="flex-1" />

        {/* Footer */}
        <Footer collapsed={!showText} />
      </aside>
    </>
  );
};

export default Sidebar;
