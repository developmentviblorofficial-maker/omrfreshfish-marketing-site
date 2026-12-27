import React from "react";
import { MinimalFish } from "./Decorations";
import Image from "next/image";

export default function CtaBanner() {
  return (
    <section className="relative overflow-hidden bg-[#0a5a35] py-20 sm:py-24">
      {/* Subtle seafood background */}
      <Image
        src="/images/prawns-plate.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-20 mix-blend-luminosity"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#0b5c36]/85 via-[#094e2e]/88 to-[#073f25]/92"
        aria-hidden="true"
      />

      <MinimalFish className="pointer-events-none absolute left-10 top-8 z-[1] -rotate-6 opacity-[0.2] hidden h-20 w-36 md:block" color="#ffffff" />
      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8">
        <h2 className="text-[32px] font-extrabold leading-[1.16] tracking-[-0.025em] text-white sm:text-[42px] lg:text-[46px]">
          Bring Home the Goodness of Fresh Seafood.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-[16px] text-[#d6f0df] sm:text-[17px]">
          Explore OMR Fresh Fish and enjoy a convenient seafood shopping
          experience.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#collection"
            className="inline-flex h-12 items-center justify-center rounded-full bg-[#ffb703] px-8 text-[15px] font-bold text-[#141918] shadow-sm transition-colors hover:bg-[#f5a600]"
          >
            Shop Now
          </a>
          <a
            href="#download-app"
            className="inline-flex h-12 items-center justify-center rounded-full bg-white px-8 text-[15px] font-bold text-[#141918] shadow-sm transition-colors hover:bg-[#e8f8ed]"
          >
            Download App
          </a>
        </div>
      </div>
    </section>
  );
}

