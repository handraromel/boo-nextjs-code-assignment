import {
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
  Transition,
} from "@headlessui/react";
import React, { useEffect, useState } from "react";
import { Country, User } from "../../types";
import {
  BellIcon,
  ChevronDownIcon,
  CoinIcon,
  GhostIcon,
  HamburgerIcon,
  ProfileIcon,
  SettingsIcon,
} from "../icons";
import { Dropdown, SearchBar } from "../ui";

interface HeaderProps {
  onMenuClick?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  const [countries, setCountries] = useState<Country[]>([]);
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    // Fetch countries
    fetch("/api/countries")
      .then((res) => res.json())
      .then((data) => {
        setCountries(data);
        setSelectedCountry(data[0]);
      });

    // Fetch current user
    fetch("/api/current-user")
      .then((res) => res.json())
      .then((data) => setCurrentUser(data));
  }, []);

  const countryOptions = countries.map((country) => ({
    value: country.code,
    label: country.name,
    icon: <span>{country.flag}</span>,
  }));

  return (
    <header className="sticky top-0 z-50 bg-boo-dark">
      <div className="flex items-center gap-4 px-4 py-3">
        {/* Hamburger Menu - Always visible to toggle sidebar */}
        <button
          onClick={onMenuClick}
          className="p-2 text-boo-text hover:text-boo-cyan transition-colors"
        >
          <HamburgerIcon size={24} />
        </button>

        {/* BOO Logo */}
        <a
          href="https://boo.world"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 shrink-0"
        >
          <span className="text-xl font-bold text-boo-text hidden sm:inline">
            BOO
          </span>
        </a>

        <SearchBar placeholder="Search" className="flex-1 hidden sm:flex" />

        {/* Right Side Items */}
        <div className="flex items-center gap-3 ml-auto">
          {/* Dimension/Country Selector */}
          <Dropdown
            options={countryOptions}
            selected={
              selectedCountry
                ? {
                    value: selectedCountry.code,
                    label: selectedCountry.name,
                    icon: <span>{selectedCountry.flag}</span>,
                  }
                : undefined
            }
            onSelect={(option) => {
              const country = countries.find((c) => c.code === option.value);
              if (country) setSelectedCountry(country);
            }}
            placeholder="Select country"
            className="hidden md:block"
            buttonClassName="text-sm"
          />

          {/* Notification Bell */}
          <button className="p-2 text-boo-text hover:text-boo-cyan transition-colors relative">
            <BellIcon size={22} />
          </button>

          {/* Coins */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-boo-dark-secondary rounded-full">
            <CoinIcon size={20} />
            <span className="text-sm font-medium text-boo-text">
              {currentUser?.coins || 0}
            </span>
          </div>

          {/* User Profile Dropdown */}
          <Menu as="div" className="relative">
            <MenuButton className="flex items-center gap-2 p-1.5 hover:bg-boo-gray rounded-full transition-colors group">
              <div className="relative">
                <GhostIcon size={32} />
                {/* Progress ring */}
                <div className="absolute -bottom-1 -right-1 bg-boo-cyan text-white text-[10px] px-1 rounded-full">
                  15%
                </div>
              </div>
              <span className="text-boo-text font-medium hidden sm:inline group-hover:text-boo-cyan transition-colors">
                {currentUser?.name || "Soul"}
              </span>
              <ChevronDownIcon
                size={16}
                className="text-boo-text group-hover:text-boo-cyan transition-colors"
              />
            </MenuButton>

            <Transition
              enter="transition ease-out duration-100"
              enterFrom="transform opacity-0 scale-95"
              enterTo="transform opacity-100 scale-100"
              leave="transition ease-in duration-75"
              leaveFrom="transform opacity-100 scale-100"
              leaveTo="transform opacity-0 scale-95"
            >
              <MenuItems className="absolute right-0 mt-2 w-48 origin-top-right bg-boo-dark-secondary border border-boo-gray rounded-lg shadow-lg z-50">
                <div className="py-1">
                  <MenuItem>
                    {({ active }) => (
                      <button
                        className={`w-full flex items-center gap-3 px-4 py-2.5 text-left ${
                          active ? "text-boo-cyan" : "text-boo-text"
                        } transition-colors`}
                      >
                        <ProfileIcon size={20} />
                        <span>Profile</span>
                      </button>
                    )}
                  </MenuItem>
                  <MenuItem>
                    {({ active }) => (
                      <button
                        className={`w-full flex items-center gap-3 px-4 py-2.5 text-left ${
                          active ? "text-boo-cyan" : "text-boo-text"
                        } transition-colors`}
                      >
                        <SettingsIcon size={20} />
                        <span>Settings</span>
                      </button>
                    )}
                  </MenuItem>
                </div>
              </MenuItems>
            </Transition>
          </Menu>
        </div>
      </div>
    </header>
  );
};

export default Header;
