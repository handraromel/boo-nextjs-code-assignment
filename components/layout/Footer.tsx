import React from "react";
import { AppleIcon, PlayStoreIcon } from "../icons";

interface FooterProps {
  collapsed?: boolean;
}

const Footer: React.FC<FooterProps> = ({ collapsed = false }) => {
  if (collapsed) {
    return (
      <footer className="mt-auto pt-4 pb-6 px-2 flex flex-col items-center gap-3">
        {/* Play Store - separate card */}
        <a
          href="https://play.google.com/store"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-boo-dark rounded-xl p-3 card-shadow text-boo-text hover:text-boo-cyan transition-colors"
          title="Google Play"
        >
          <PlayStoreIcon size={20} />
        </a>

        {/* App Store - separate card */}
        <a
          href="https://apps.apple.com"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-boo-dark rounded-xl p-3 card-shadow text-boo-text hover:text-boo-cyan transition-colors"
          title="App Store"
        >
          <AppleIcon size={20} />
        </a>

        {/* Language - separate card */}
        <div className="bg-boo-dark rounded-xl px-3 py-2 card-shadow">
          <span className="text-xs text-boo-text">en</span>
        </div>
      </footer>
    );
  }

  return (
    <footer className="mt-auto pt-8 pb-6 px-4">
      {/* App Store Links */}
      <div className="flex items-center gap-4 mb-6">
        <a
          href="https://play.google.com/store"
          target="_blank"
          rel="noopener noreferrer"
          className="text-boo-text hover:text-boo-cyan transition-colors"
        >
          <PlayStoreIcon size={24} />
        </a>
        <a
          href="https://apps.apple.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-boo-text hover:text-boo-cyan transition-colors"
        >
          <AppleIcon size={24} />
        </a>
      </div>

      {/* Language Selector */}
      <button className="mb-6 px-4 py-2 bg-boo-dark rounded-full text-sm text-boo-text hover:bg-boo-gray transition-colors card-shadow">
        English
      </button>

      {/* Tagline */}
      <p className="text-boo-text-secondary text-sm mb-4">
        We stand for love. 💜
      </p>

      {/* Links */}
      <div className="flex flex-wrap gap-4 text-xs text-boo-text-secondary mb-4">
        <a href="/terms" className="hover:text-boo-cyan transition-colors">
          Terms
        </a>
        <a href="/privacy" className="hover:text-boo-cyan transition-colors">
          Privacy
        </a>
        <a href="/faq" className="hover:text-boo-cyan transition-colors">
          FAQ
        </a>
        <a
          href="/safety-tips"
          className="hover:text-boo-cyan transition-colors"
        >
          Safety Tips
        </a>
      </div>

      {/* Copyright */}
      <p className="text-xs text-boo-text-secondary">
        © 2025 Boo Enterprises, Inc.
      </p>
    </footer>
  );
};

export default Footer;
