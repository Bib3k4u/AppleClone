'use client';

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Apple-like responsive Navbar for Next.js + Tailwind CSS

export default function AppleCloneNavbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const navItems = [
    { name: "Store", href: "#" },
    { name: "Mac", href: "#" },
    { name: "iPad", href: "#" },
    { name: "iPhone", href: "#" },
    { name: "Watch", href: "/watch" },
    { name: "Vision", href: "#" },
    { name: "AirPods", href: "/airpods" },
    { name: "TV & Home", href: "#" },
    { name: "Entertainment", href: "#" },
    { name: "Accessories", href: "#" },
    { name: "Support", href: "#" },
  ];

  const isActive = (href: string) => {
    if (href === '#') return false;
    return pathname === href;
  };

  return (
    <header className="bg-white/80 backdrop-blur sticky top-0 z-50  border-gray-200">
      <nav className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 md:h-16">
          {/* Left: Apple logo */}
          <div className="flex items-center flex-0">
            <a href="/" className="inline-flex items-center p-1 -ml-1" aria-label="Apple">
              <svg height="44" viewBox="0 0 14 44" width="14" xmlns="http://www.w3.org/2000/svg"><path d="m13.0729 17.6825a3.61 3.61 0 0 0 -1.7248 3.0365 3.5132 3.5132 0 0 0 2.1379 3.2223 8.394 8.394 0 0 1 -1.0948 2.2618c-.6816.9812-1.3943 1.9623-2.4787 1.9623s-1.3633-.63-2.613-.63c-1.2187 0-1.6525.6507-2.644.6507s-1.6834-.9089-2.4787-2.0243a9.7842 9.7842 0 0 1 -1.6628-5.2776c0-3.0984 2.014-4.7405 3.9969-4.7405 1.0535 0 1.9314.6919 2.5924.6919.63 0 1.6112-.7333 2.8092-.7333a3.7579 3.7579 0 0 1 3.1604 1.5802zm-3.7284-2.8918a3.5615 3.5615 0 0 0 .8469-2.22 1.5353 1.5353 0 0 0 -.031-.32 3.5686 3.5686 0 0 0 -2.3445 1.2084 3.4629 3.4629 0 0 0 -.8779 2.1585 1.419 1.419 0 0 0 .031.2892 1.19 1.19 0 0 0 .2169.0207 3.0935 3.0935 0 0 0 2.1586-1.1368z"></path></svg>
            </a>
          </div>

          {/* Center: Nav links (hidden on small screens) */}
          <ul className="hidden md:flex gap-8 mx-auto items-center whitespace-nowrap">
            {navItems.map((item) => (
              <li key={item.name}>
                <Link 
                  href={item.href} 
                  className={`text-md transition-colors relative ${
                    isActive(item.href) 
                      ? 'text-black font-medium' 
                      : 'text-gray-800 hover:text-black'
                  }`}
                >
                  {item.name}
                  {isActive(item.href) && (
                    <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-black rounded-full"></span>
                  )}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right: icons and mobile menu button */}
          <div className="flex items-center gap-2">
            {/* Search icon */}
            <button
              aria-label="Search"
              className="p-2 rounded-full hover:bg-gray-100 active:bg-gray-200"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </button>

            {/* Bag icon */}
            <button
              aria-label="Bag"
              className="p-2 rounded-full hover:bg-gray-100 active:bg-gray-200"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M6 7h12l-1 12H7L6 7z" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M9 7V6a3 3 0 116 0v1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            {/* Mobile menu button (visible on small screens) */}
            <button
              onClick={() => setOpen(!open)}
              aria-label="Open menu"
              className="md:hidden p-2 rounded-full hover:bg-gray-100 active:bg-gray-200"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile panel (full-screen) */}
      <div
        className={`fixed inset-0 z-40 md:hidden transform ${open ? "translate-y-0" : "-translate-y-full"} transition-transform duration-300`}
        aria-hidden={!open}
      >
        <div className="bg-white h-full w-full shadow-md overflow-auto">
          <div className="flex items-center justify-between p-4 border-b">
            <a href="/" className="inline-flex items-center p-1 -ml-1" aria-label="Apple">
              <svg width="20" height="24" viewBox="0 0 17 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="block">
                <path d="M11.1 2.1c-.8.9-1.7 1.6-2.7 1.6-.1-1.1.6-2.3 1.4-3.1.8-.8 1.9-1.4 2.7-1.3.1 1 .0 2.2-1.4 2.8z" fill="currentColor" />
              </svg>
            </a>

            <button
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="p-2 rounded-full hover:bg-gray-100 active:bg-gray-200"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M6 6l12 12M6 18L18 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          <div className="p-6">
            <ul className="grid gap-4">
              {navItems.map((item) => (
                <li key={item.name}>
                  <Link 
                    href={item.href} 
                    className={`block text-lg py-3 border-b border-gray-100 ${
                      isActive(item.href) 
                        ? 'font-bold text-black' 
                        : 'font-semibold text-gray-900'
                    }`}
                    onClick={() => setOpen(false)}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-6 border-t pt-6">
              <h3 className="text-xs text-gray-500 uppercase tracking-wide mb-3">Quick Links</h3>
              <ul className="space-y-2 text-base">
                <li>
                  <a href="#" className="block">Find a Store</a>
                </li>
                <li>
                  <a href="#" className="block">Account</a>
                </li>
                <li>
                  <a href="#" className="block">Apple Trade In</a>
                </li>
              </ul>
            </div>

          </div>
        </div>
      </div>
    </header>
  );
}