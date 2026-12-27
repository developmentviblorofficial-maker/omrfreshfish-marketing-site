import React from "react";
import Image from "next/image";
import { Award, ShieldCheck, Truck } from "lucide-react";
import { MinimalSquid } from "./Decorations";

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
        {/* Left prawn visual */}
        <div className="relative flex justify-center lg:col-span-6">
          <div className="relative w-full max-w-[460px] lg:max-w-[540px]">
            <Image
              src="/images/prawns-plate-v2.png"
              alt="Fresh prawns arranged on crushed ice with lemon, parsley, and Fresh & Healthy badge"
              width={920}
              height={730}
              unoptimized
              className="h-auto w-full object-contain"
            />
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

