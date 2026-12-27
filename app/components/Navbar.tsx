"use client";

import React, { useState } from "react";
import { Menu, Search, X } from "lucide-react";
import { BrandLogo } from "./Decorations";
import SpecularButton from "./SpecularButton";

const navLinks = [
  { label: "Home", href: "#home", active: true },
  { label: "About Us", href: "#about", active: false },
  { label: "Contact Us", href: "#contact", active: false },
  { label: "FAQ", href: "#faq", active: false },
  { label: "Help & Support", href: "#support", active: false },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur border-b border-[#e5efe8]">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Brand */}
        <a href="#home" className="shrink-0">
          <BrandLogo />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7 lg:gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`relative py-1.5 text-[14px] font-medium transition-colors ${
                link.active
                  ? "text-[#087443]"
                  : "text-[#1f292e] hover:text-[#087443]"
              }`}
            >
              {link.label}
              {link.active && (
                <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#087443]" />
              )}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-3.5">
          <button
            type="button"
            aria-label="Search seafood"
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#087443] transition-colors hover:bg-[#e8f8ed]"
          >
            <Search className="h-[19px] w-[19px]" strokeWidth={2} />
          </button>
          <SpecularButton
            href="#download-app"
            size="sm"
            radius={999}
            tint="#087443"
            tintOpacity={1}
            textColor="#ffffff"
            lineColor="#a7f3d0"
            baseColor="#065d35"
            className="h-10 px-5 text-[14px] font-semibold"
          >
            Download App
          </SpecularButton>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="flex md:hidden h-10 w-10 items-center justify-center rounded-lg text-[#087443] hover:bg-[#e8f8ed]"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#e5efe8] bg-white px-5 py-4 shadow-md">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`py-1.5 text-[15px] font-medium ${
                  link.active ? "text-[#087443]" : "text-[#1f292e]"
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#download-app"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex h-11 items-center justify-center rounded-full bg-[#087443] px-5 text-[14px] font-semibold text-white"
            >
              Download App
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

