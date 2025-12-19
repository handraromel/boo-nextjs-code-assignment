import React from "react";
import {
  DatabaseIcon,
  GlobeIcon,
  HeartIcon,
  HomeIcon,
  MessageIcon,
  ProfileIcon,
  TestIcon,
} from "../icons";

interface NavItem {
  id: string;
  label: string;
  href: string;
  icon: React.ReactNode;
  isActive?: boolean;
}

interface NavbarProps {
  activeItem?: string;
  collapsed?: boolean;
}

const navItems: NavItem[] = [
  { id: "home", label: "Home", href: "/", icon: <HomeIcon size={22} /> },
  {
    id: "match",
    label: "Match",
    href: "/match",
    icon: <HeartIcon size={22} />,
  },
  {
    id: "messages",
    label: "Messages",
    href: "/messages",
    icon: <MessageIcon size={22} />,
  },
  {
    id: "profile",
    label: "Profile",
    href: "/profile",
    icon: <ProfileIcon size={22} />,
  },
];

const secondaryNavItems: NavItem[] = [
  {
    id: "personality-database",
    label: "Personality Database",
    href: "/personality-database",
    icon: <DatabaseIcon size={22} />,
  },
  {
    id: "personality-tests",
    label: "Personality Tests",
    href: "/personality-tests",
    icon: <TestIcon size={22} />,
  },
  {
    id: "resources",
    label: "Resources",
    href: "/resources",
    icon: <GlobeIcon size={22} />,
  },
];

const Navbar: React.FC<NavbarProps> = ({
  activeItem = "home",
  collapsed = false,
}) => {
  return (
    <nav className="flex flex-col h-full">
      {/* Primary Navigation */}
      <ul className="space-y-1">
        {navItems.map((item) => (
          <li key={item.id}>
            <a
              href={item.href}
              className={`
                flex items-center gap-3 px-4 py-3 rounded-lg
                transition-colors duration-200
                ${collapsed ? "justify-center" : ""}
                ${
                  item.id === activeItem
                    ? "text-boo-cyan"
                    : "text-boo-text hover:text-boo-cyan hover:bg-boo-dark-secondary"
                }
              `}
              title={collapsed ? item.label : undefined}
            >
              {item.icon}
              {!collapsed && <span className="font-medium">{item.label}</span>}
            </a>
          </li>
        ))}
      </ul>

      {/* Divider */}
      <div className="my-4" />

      {/* Secondary Navigation */}
      <ul className="space-y-1">
        {secondaryNavItems.map((item) => (
          <li key={item.id}>
            <a
              href={item.href}
              className={`
                flex items-center gap-3 px-4 py-3 rounded-lg
                transition-colors duration-200
                ${collapsed ? "justify-center" : ""}
                ${
                  item.id === activeItem
                    ? "text-boo-cyan"
                    : "text-boo-text hover:text-boo-cyan hover:bg-boo-dark-secondary"
                }
              `}
              title={collapsed ? item.label : undefined}
            >
              {item.icon}
              {!collapsed && <span className="font-medium">{item.label}</span>}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
