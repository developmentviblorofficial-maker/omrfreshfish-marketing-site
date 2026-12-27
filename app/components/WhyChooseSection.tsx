import React from "react";
import Image from "next/image";
import { ArrowRight, Fish, ShieldCheck, Smartphone, Truck } from "lucide-react";
import { LeafPair, OutlineFishWatermark, MinimalFish } from "./Decorations";
import SpecularButton from "./SpecularButton";

const reasons = [
  {
    title: "Fresh Seafood",
    description: "Enjoy carefully selected seafood for your everyday meals.",
    image: "/images/why-fresh.jpg",
    alt: "Fresh whole fish with lemon and parsley",
    icon: Fish,
    blobClass: "blob-shape-1",
  },
  {
    title: "Quality & Hygiene",
    description: "We focus on hygienic handling and careful packaging.",
    image: "/images/why-hygiene.jpg",
    alt: "Gloved hand handling fresh fish on ice",
    icon: ShieldCheck,
    blobClass: "blob-shape-2",
  },
  {
    title: "Convenient Delivery",
    description:
      "Enjoy the convenience of getting seafood delivered to your doorstep.",
    image: "/images/why-delivery.jpg",
    alt: "Delivery partner handing fresh seafood bag to a customer",
    icon: Truck,
    blobClass: "blob-shape-3",
  },
  {
    title: "Customer Convenience",
    description:
      "A simple and convenient seafood shopping experience through our mobile app.",
    image: "/images/why-app.jpg",
    alt: "Customer holding smartphone showing OMR Fresh Fish mobile app",
    icon: Smartphone,
    blobClass: "blob-shape-4",
  },
];

export default function WhyChooseSection() {
  return (
    <section
      id="why-choose"
      className="relative isolate overflow-hidden bg-[#f8fcfa] py-16 sm:py-22 lg:py-24"
    >
      <MinimalFish className="pointer-events-none absolute left-8 top-6 -z-10 -rotate-6 -scale-x-100 opacity-[0.13] hidden h-20 w-36 md:block" color="#087443" />
      {/* Subtle decorative leaves bottom-left */}
      <div
        className="pointer-events-none absolute bottom-10 left-8 hidden opacity-25 lg:block"
        aria-hidden="true"
      >
        <div className="flex items-end gap-3">
          <span className="h-9 w-4 -rotate-12 rounded-full bg-[#7fd4a1]" />
          <span className="h-12 w-5 rotate-12 rounded-full bg-[#5ec88a]" />
          <span className="h-7 w-4 rotate-45 rounded-full bg-[#7fd4a1]" />
        </div>
      </div>

      {/* Subtle outline fish bottom-right */}
      <OutlineFishWatermark className="pointer-events-none absolute bottom-6 right-8 hidden h-20 w-36 opacity-80 lg:block" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="flex flex-col items-center text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#dff5e6] px-5 py-1.5 text-[13px] font-semibold text-[#065d35]">
            <ShieldCheck className="h-4 w-4 text-[#087443]" strokeWidth={2} />
            <span>Why Choose OMR Fresh Fish?</span>
          </div>

          <div className="relative inline-flex items-center gap-4 sm:gap-8">
            <LeafPair className="hidden h-7 w-7 sm:block" />
            <h2 className="text-[32px] font-extrabold tracking-[-0.025em] text-[#064e32] sm:text-[40px] lg:text-[44px]">
              Why Choose OMR Fresh Fish?
            </h2>
            <LeafPair flip className="hidden h-7 w-7 sm:block" />
          </div>

          <p className="mt-3 max-w-xl text-[15px] text-[#55615c] sm:text-[16px]">
            Freshness, quality and convenience — all in one place.
          </p>

          <span className="mt-4 h-1 w-16 rounded-full bg-[#087443]" />
        </div>

        {/* 4-column grid */}
        <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#e3efe7]">
          {reasons.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex flex-col items-center px-5 text-center"
              >
                <div className="relative mb-6 h-[185px] w-[195px]">
                  {/* Soft mint offset halo */}
                  <div
                    className={`absolute -inset-2 bg-[#c8efd6]/80 ${item.blobClass}`}
                    aria-hidden="true"
                  />
                  {/* Masked photo */}
                  <div
                    className={`relative h-full w-full overflow-hidden bg-white shadow-sm ${item.blobClass}`}
                  >
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="210px"
                      className="object-cover"
                    />
                  </div>
                  {/* Floating Icon badge */}
                  <div className="absolute -right-2 top-3 z-10 flex h-12 w-12 items-center justify-center rounded-full border-4 border-[#f8fcfa] bg-[#e6f8ec] text-[#087443] shadow-sm">
                    <Icon className="h-5 w-5" strokeWidth={2} />
                  </div>
                </div>

                <h3 className="text-[18px] font-bold text-[#064e32]">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-[240px] text-[14px] leading-[1.55] text-[#55615c]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 flex justify-center">
          <SpecularButton
            href="#freshness"
            size="md"
            radius={999}
            tint="#087443"
            tintOpacity={1}
            textColor="#ffffff"
            lineColor="#a7f3d0"
            baseColor="#065d35"
            className="h-12 px-8 text-[15px] font-semibold"
          >
            <span>Explore More</span>
            <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
          </SpecularButton>
        </div>
      </div>
    </section>
  );
}

