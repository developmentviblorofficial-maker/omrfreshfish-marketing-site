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
        <div className="relative overflow-hidden rounded-[28px] border-t-[6px] border-[#087443] bg-gradient-to-br from-[#f2fbf5] via-[#e6f7ec] to-[#d4f0df] shadow-[0_14px_40px_rgba(6,78,50,0.08)]">
          <MinimalPrawn className="pointer-events-none absolute bottom-2 left-3 h-12 w-20 -rotate-6 opacity-[0.16] sm:h-16 sm:w-28 lg:bottom-4 lg:left-6 lg:h-20 lg:w-36" color="#087443" />
          <div className="grid grid-cols-1 items-center lg:grid-cols-12">
            {/* Left Content */}
            <div className="relative z-10 px-6 py-10 sm:px-12 sm:py-14 lg:col-span-6">
              <div className="flex w-fit items-center gap-2 rounded-full bg-[#ffb703] px-4 py-1.5 text-[14px] font-bold text-[#141918] shadow-sm">
                <Tag className="h-4 w-4" strokeWidth={2.2} />
                <span>Offer value | OFF</span>
              </div>

              <div className="relative mt-5 block w-fit">
                <h2 className="text-[38px] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#064e32] sm:text-[48px] lg:text-[52px]">
                  Make Every Meal
                  <br />
                  <span className="text-[#0c8a50]">More</span>
                </h2>
                <BurstRays className="pointer-events-none absolute -right-11 bottom-1 h-10 w-10" />
              </div>

              <p className="mt-4 text-[17px] font-medium text-[#5c6d65]">
                [Offer details and validity]
              </p>

              {/* Tags */}
              <div className="mt-6 flex flex-wrap gap-2.5">
                {offerTags.map((tag) => {
                  const Icon = tag.icon;
                  return (
                    <span
                      key={tag.label}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#a9d9bc] bg-white/60 px-3.5 py-1.5 text-[13px] font-semibold text-[#064e32] backdrop-blur-sm"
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

            {/* Right Image */}
            <div className="relative h-[300px] w-full sm:h-[360px] lg:col-span-6 lg:h-[420px]">
              <div className="relative h-full w-full overflow-hidden lg:rounded-l-[220px]">
                <Image
                  src="/images/salmon-offer.jpg"
                  alt="Three fresh salmon fillets on a ceramic plate with dill and lemon"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

