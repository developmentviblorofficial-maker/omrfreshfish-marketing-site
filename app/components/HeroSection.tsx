import React from "react";
import { SplashDrops } from "./Decorations";
import TiltedCard from "./TiltedCard";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#e8faee] py-14 sm:py-18 lg:py-22"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-10">
        {/* Left Copy */}
        <div className="lg:col-span-6">
          <div className="mb-5 inline-flex items-center gap-2 text-[15px] font-semibold text-[#087443]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#087443]" />
            <span>Bringing Freshness to Your Table</span>
          </div>

          <h1 className="text-[42px] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#141918] sm:text-[54px] lg:text-[60px]">
            Fresh Seafood,
            <br />
            Delivered to Your
            <br />
            Doorstep.
          </h1>

          <p className="mt-6 max-w-lg text-[16px] leading-[1.65] text-[#4c5b55] sm:text-[17px]">
            Experience the goodness of fresh fish and seafood, carefully
            sourced, hygienically handled, and delivered to your home.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#collection"
              className="inline-flex h-12 items-center justify-center rounded-full bg-[#ffb703] px-7 text-[15px] font-bold text-[#141918] shadow-sm transition-colors hover:bg-[#f5a600]"
            >
              Shop Fresh Seafood
            </a>
            <a
              href="#download-app"
              className="inline-flex h-12 items-center justify-center rounded-full border-[1.5px] border-[#087443] bg-transparent px-7 text-[15px] font-semibold text-[#087443] transition-colors hover:bg-[#087443] hover:text-white"
            >
              Download Our App
            </a>
          </div>
        </div>

        {/* Right Hero Visual */}
        <div className="relative flex justify-center lg:col-span-6 lg:justify-end">
          <div className="relative w-full max-w-[540px]">
            {/* Organic mint arch backdrop */}
            <div
              className="pointer-events-none absolute -top-7 left-1/2 h-[96%] w-[88%] -translate-x-1/2 rounded-t-[240px] rounded-b-[160px] bg-[#c7eed5]/70"
              aria-hidden="true"
            />
            {/* Splash drops */}
            <SplashDrops className="pointer-events-none absolute -right-1 top-2 z-20 h-14 w-14 sm:right-2 sm:top-3 sm:h-16 sm:w-16" />

            <div className="relative z-10 aspect-[1080/760] w-full">
              <TiltedCard
                imageSrc="/images/hero-seafood.jpg"
                altText="Fresh salmon steaks, white fish fillets, prawns, parsley, and lemon on crushed ice"
                captionText="Fresh Daily Catch"
                containerWidth="100%"
                containerHeight="100%"
                imageWidth="100%"
                imageHeight="100%"
                radius={36}
                rotateAmplitude={10}
                scaleOnHover={1.04}
                glare={0.35}
                shadow={0.45}
                floating={true}
                showTooltip={true}
                intro={true}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
