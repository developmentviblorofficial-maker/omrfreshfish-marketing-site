import React from "react";
import Image from "next/image";
import { Award, Leaf, ShieldCheck, Truck } from "lucide-react";
import { SplashDrops, MinimalSquid } from "./Decorations";

const highlights = [
  {
    title: "Carefully Selected",
    description: "Seafood selection focused on quality.",
    icon: Award,
  },
  {
    title: "Hygienically Handled",
    description: "Careful handling and packaging practices.",
    icon: ShieldCheck,
  },
  {
    title: "Delivered to Your Home",
    description: "Convenient seafood delivery to your doorstep.",
    icon: Truck,
  },
];

export default function FreshnessSection() {
  return (
    <section id="freshness" className="relative isolate overflow-hidden bg-white py-16 sm:py-22 lg:py-26">
      <MinimalSquid className="pointer-events-none absolute bottom-3 right-3 -z-10 h-12 w-20 rotate-6 opacity-[0.15] sm:h-16 sm:w-28 lg:bottom-6 lg:right-8 lg:h-20 lg:w-36" color="#087443" />
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10">
        {/* Left circular prawn visual */}
        <div className="relative flex justify-center lg:col-span-6">
          <div className="relative h-[320px] w-[320px] sm:h-[420px] sm:w-[420px] lg:h-[460px] lg:w-[460px]">
            {/* Mint curved ring */}
            <div
              className="pointer-events-none absolute -inset-3 rounded-full bg-gradient-to-tr from-[#d7f5e1] via-[#eafaf0] to-[#c7eed5]"
              aria-hidden="true"
            />

            {/* Splash drops top-left */}
            <SplashDrops className="pointer-events-none absolute -left-3 top-2 z-20 h-14 w-14 -rotate-90 sm:h-16 sm:w-16" />

            {/* Image */}
            <div className="relative z-10 h-full w-full overflow-hidden rounded-full border-[6px] border-white shadow-[0_18px_50px_rgba(8,116,67,0.1)]">
              <Image
                src="/images/prawns-plate.jpg"
                alt="Fresh prawns arranged on crushed ice with lemon and parsley"
                fill
                sizes="(max-width: 640px) 320px, (max-width: 1024px) 420px, 460px"
                className="object-cover"
              />
            </div>

            {/* Floating badge */}
            <div className="absolute right-2 top-3 z-20 flex h-24 w-24 flex-col items-center justify-center rounded-full bg-[#dff5e6] text-center shadow-md sm:right-5 sm:top-4 sm:h-28 sm:w-28">
              <Leaf className="mb-0.5 h-5 w-5 text-[#087443]" strokeWidth={2.2} />
              <span className="text-[14px] font-bold italic leading-tight text-[#087443] sm:text-[16px]">
                Fresh
                <br />
                &amp; Healthy
              </span>
            </div>
          </div>
        </div>

        {/* Right Content */}
        <div className="lg:col-span-6">
          <span className="mb-5 block h-1 w-20 rounded-full bg-[#087443]" />

          <h2 className="text-[34px] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#064e32] sm:text-[42px] lg:text-[46px]">
            Freshness Makes Every{" "}
            <br className="hidden sm:block" />
            Meal Special.
          </h2>

          <p className="mt-5 max-w-lg text-[16px] leading-[1.68] text-[#55615c]">
            From careful selection to hygienic handling and packaging, we aim to
            make your seafood experience simple, convenient and enjoyable.
          </p>

          <div className="mt-8 divide-y divide-[#e6efe9]">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-center gap-5 py-5 first:pt-2 last:pb-0"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#e6f8ec] text-[#087443]">
                    <Icon className="h-6 w-6" strokeWidth={1.8} />
                  </div>
                  <div>
                    <h3 className="text-[17px] font-bold text-[#064e32]">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-[14px] text-[#5c6963]">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

