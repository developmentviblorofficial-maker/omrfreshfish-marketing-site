import React from "react";
import { MinimalSquid } from "./Decorations";
import SpecularButton from "./SpecularButton";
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

      <MinimalSquid className="pointer-events-none absolute left-3 top-4 z-[1] h-12 w-20 -rotate-6 opacity-[0.2] sm:h-16 sm:w-28 lg:left-10 lg:top-8 lg:h-20 lg:w-36" color="#ffffff" />
      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8">
        <h2 className="text-[32px] font-extrabold leading-[1.16] tracking-[-0.025em] text-white sm:text-[42px] lg:text-[46px]">
          Bring Home the Goodness of Fresh Seafood.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-[16px] text-[#d6f0df] sm:text-[17px]">
          Explore OMR Fresh Fish and enjoy a convenient seafood shopping
          experience.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <SpecularButton
            href="#collection"
            size="md"
            radius={999}
            tint="#ffb703"
            tintOpacity={1}
            textColor="#141918"
            lineColor="#ffffff"
            baseColor="#e5a000"
            className="h-12 px-8 text-[15px] font-bold"
          >
            Shop Now
          </SpecularButton>
          <SpecularButton
            href="#download-app"
            size="md"
            radius={999}
            tint="#ffffff"
            tintOpacity={1}
            textColor="#141918"
            lineColor="#6ee7b7"
            baseColor="#e5efe8"
            className="h-12 px-8 text-[15px] font-bold"
          >
            Download App
          </SpecularButton>
        </div>
      </div>
    </section>
  );
}

