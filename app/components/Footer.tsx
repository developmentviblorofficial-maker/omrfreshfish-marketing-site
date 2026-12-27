import React from "react";
import { BrandLogo, MinimalFish } from "./Decorations";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/#contact" },
  { label: "FAQ", href: "/#faq" },
  { label: "Help & Support", href: "/#support" },
];

export default function Footer() {
  return (
    <footer id="footer" className="relative isolate overflow-hidden bg-[#0b3d26] text-[#d4e8dc]">
      <MinimalFish className="pointer-events-none absolute bottom-3 right-3 -z-10 h-12 w-20 rotate-6 opacity-[0.12] sm:h-16 sm:w-28 lg:bottom-6 lg:right-8 lg:h-20 lg:w-36" color="#ffffff" />
      <div
        id="contact"
        className="mx-auto max-w-7xl px-5 pb-12 pt-16 sm:px-8 lg:px-10"
      >
        <div
          id="support"
          className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4"
        >
          {/* Brand */}
          <div>
            <BrandLogo light />
            <p className="mt-4 max-w-[240px] text-[14px] leading-[1.65] text-[#c3ddd0]">
              Fresh fish and seafood, delivered in Chennai&apos;s OMR region.
            </p>
            <div className="mt-5 flex flex-wrap gap-2 text-[13px] text-[#c3ddd0]">
              <span>[Instagram]</span>
              <span>[Facebook]</span>
              <span>[YouTube]</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[16px] font-bold text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[#c3ddd0] transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="text-[16px] font-bold text-white">
              Customer Support
            </h3>
            <ul className="mt-4 space-y-2 text-[14px] text-[#c3ddd0]">
              <li>Phone: [number]</li>
              <li>WhatsApp: [number]</li>
              <li>Email: [address]</li>
              <li>Address: [business address]</li>
            </ul>
          </div>

          {/* Get the App */}
          <div>
            <h3 className="text-[16px] font-bold text-white">Get the App</h3>
            <p className="mt-4 text-[14px] text-[#c3ddd0]">Download App</p>
            <div className="mt-3 flex flex-wrap gap-3">
              <a
                href="/#download-app"
                className="inline-flex min-w-[116px] flex-col items-center justify-center rounded-xl border border-[#3d6c56] px-4 py-2.5 text-center transition-colors hover:border-[#7ec49f] hover:bg-white/5"
              >
                <span className="text-[13px] font-bold text-white">
                  Google Play
                </span>
                <span className="text-[11px] text-[#b4d2c3]">[store link]</span>
              </a>
              <a
                href="/#download-app"
                className="inline-flex min-w-[116px] flex-col items-center justify-center rounded-xl border border-[#3d6c56] px-4 py-2.5 text-center transition-colors hover:border-[#7ec49f] hover:bg-white/5"
              >
                <span className="text-[13px] font-bold text-white">
                  App Store
                </span>
                <span className="text-[11px] text-[#b4d2c3]">[store link]</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#1e523a] pt-7 text-[13px] text-[#b7d3c4] sm:flex-row">
          <p>© 2026 OMR Fresh Fish</p>
          <a href="#footer" className="hover:text-white">
            Privacy Policy [link]
          </a>
          <a href="#footer" className="hover:text-white">
            Terms &amp; Conditions [link]
          </a>
        </div>
      </div>
    </footer>
  );
}

