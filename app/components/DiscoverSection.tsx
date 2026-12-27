import React from "react";
import Image from "next/image";
import { MinimalFish } from "./Decorations";
import SpecularButton from "./SpecularButton";

export default function DiscoverSection() {
  return (
    <section id="about" className="bg-white py-16 sm:py-22 lg:py-26">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-10">
        {/* Left Image */}
        <div className="relative flex justify-center lg:col-span-6">
          <div className="relative w-full max-w-[520px]">
            <MinimalFish className="pointer-events-none absolute -bottom-5 -right-4 z-20 h-10 w-[68px] rotate-6 -scale-x-100 rounded-full bg-white p-2 shadow-md sm:-right-6 sm:h-12 sm:w-[82px]" />
            {/* Rigid frame: same ratio, radius and background as the hero image.
                The photo's white backdrop is multiplied into the frame colour. */}
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[32px] bg-[#dff5e7] shadow-[0_18px_50px_rgba(8,116,67,0.12)]">
              <Image
                src="/images/discover-fish.jpg"
                alt="Two fresh silver fish on a ceramic plate with ice and curry leaves"
                fill
                sizes="(min-width: 1024px) 520px, 100vw"
                className="object-contain mix-blend-multiply"
              />
            </div>
          </div>
        </div>

        {/* Right Copy */}
        <div className="lg:col-span-6">
          <div className="mb-4 inline-flex items-center gap-2 text-[15px] font-semibold text-[#087443]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#087443]" />
            <span>Freshness for a Healthier You</span>
          </div>

          <h2 className="text-[36px] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#141918] sm:text-[44px] lg:text-[48px]">
            Discover the Fresh Fish
          </h2>

          <p className="mt-5 max-w-md text-[16px] leading-[1.7] text-[#55615c]">
            Experience the finest quality fish, sourced from trusted waters and
            delivered fresh to your doorstep. Enjoy the natural goodness and
            rich nutrition in every bite.
          </p>

          <div className="mt-8">
            <SpecularButton
              href="#why-choose"
              size="md"
              radius={999}
              tint="#ffb703"
              tintOpacity={1}
              textColor="#141918"
              lineColor="#ffffff"
              baseColor="#e5a000"
              className="h-12 px-7 text-[15px] font-bold"
            >
              Discover Our Story
            </SpecularButton>
          </div>
        </div>
      </div>
    </section>
  );
}

