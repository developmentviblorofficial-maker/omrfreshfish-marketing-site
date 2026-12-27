import React from "react";
import Image from "next/image";
import { ArrowRight, Calendar, Crown, Fish, Star, Tag } from "lucide-react";
import { BurstRays, MinimalPrawn } from "./Decorations";
import SpecularButton from "./SpecularButton";

const offerTags = [
  { label: "Seafood combos", icon: Fish },
  { label: "Seasonal", icon: Calendar },
  { label: "Festival", icon: Star },
  { label: "App-exclusive", icon: Crown },
];

export default function OfferBanner() {
  return (
    <section id="offers" className="bg-white py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Outer green frame */}
        <div className="overflow-hidden rounded-[28px] bg-[#087443] p-1.5 shadow-[0_16px_44px_rgba(6,78,50,0.12)] sm:p-2">
          {/* Inner mint banner */}
          <div className="relative overflow-hidden rounded-[22px] bg-gradient-to-br from-[#eefaf2] via-[#e4f7eb] to-[#d2f0de]">
            {/* Soft layered mint waves at bottom-left */}
            <svg
              className="pointer-events-none absolute bottom-0 left-0 h-28 w-full max-w-[780px] opacity-80"
              viewBox="0 0 780 120"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M0 72 C140 30 260 95 420 58 C560 26 680 62 780 42 L780 120 L0 120 Z"
                fill="#c2ebd2"
                fillOpacity="0.65"
              />
              <path
                d="M0 92 C160 60 320 108 500 78 C620 58 710 82 780 70 L780 120 L0 120 Z"
                fill="#a9e2c0"
                fillOpacity="0.55"
              />
            </svg>

            {/* Subtle animated sea animal */}
            <MinimalPrawn
              className="pointer-events-none absolute left-[42%] top-6 h-12 w-20 -rotate-12 opacity-[0.12] sm:h-14 sm:w-24 lg:left-[44%] lg:top-8 lg:h-16 lg:w-28"
              color="#087443"
            />

            <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
              {/* Left Content */}
              <div className="relative z-10 flex flex-col justify-center px-6 py-9 sm:px-10 sm:py-12 lg:col-span-6 lg:px-12 lg:py-11">
                <div className="flex w-fit items-center gap-2 rounded-full bg-[#ffb703] px-4 py-1.5 text-[14px] font-bold text-[#141918] shadow-sm">
                  <Tag className="h-4 w-4" strokeWidth={2.2} />
                  <span>Offer value | OFF</span>
                </div>

                <h2 className="mt-5 text-[36px] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#064e32] sm:text-[46px] lg:text-[50px]">
                  Make Every Meal
                  <br />
                  <span className="relative inline-block text-[#0c8a50]">
                    More
                    <BurstRays className="pointer-events-none absolute -right-12 bottom-1 h-9 w-9 sm:h-10 sm:w-10" />
                  </span>
                </h2>

                <p className="mt-4 text-[16px] font-medium text-[#5c6d65] sm:text-[17px]">
                  [Offer details and validity]
                </p>

                {/* Tags — single row on desktop */}
                <div className="mt-6 flex flex-wrap gap-2 lg:flex-nowrap">
                  {offerTags.map((tag) => {
                    const Icon = tag.icon;
                    return (
                      <span
                        key={tag.label}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#a9d9bc] bg-white/70 px-3 py-1.5 text-[12.5px] font-semibold text-[#064e32] backdrop-blur-sm sm:px-3.5 sm:text-[13px]"
                      >
                        <Icon className="h-3.5 w-3.5 text-[#087443]" strokeWidth={2} />
                        {tag.label}
                      </span>
                    );
                  })}
                </div>

                <div className="mt-7">
                  <SpecularButton
                    href="#download-app"
                    size="md"
                    radius={999}
                    tint="#ffb703"
                    tintOpacity={1}
                    textColor="#141918"
                    lineColor="#ffffff"
                    baseColor="#e5a000"
                    className="h-12 px-7 text-[15px] font-bold"
                  >
                    <span>Explore Offers</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={2.3} />
                  </SpecularButton>
                </div>
              </div>

              {/* Right Image — full-bleed arched cutout */}
              <div className="relative min-h-[260px] w-full sm:min-h-[320px] lg:col-span-6 lg:min-h-[380px]">
                <div className="relative h-full w-full overflow-hidden">
                  <Image
                    src="/images/salmon-offer-v2.png"
                    alt="Three fresh salmon fillets on a ceramic plate with dill and lemon"
                    fill
                    unoptimized
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-left"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
