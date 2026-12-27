import React from "react";
import { ArrowRight, Fish, Shell, ShieldCheck, Sparkles, UtensilsCrossed, Waves } from "lucide-react";
import { LeafPair, MinimalCrab } from "./Decorations";
import TiltedCard from "./TiltedCard";
import SpecularButton from "./SpecularButton";

const categories = [
  {
    title: "Sea Fish",
    description: "Coastal favourites for curry or fry.",
    image: "/images/cat-sea-fish.jpg",
    alt: "Fresh sea fish steaks on ice with lemon and parsley",
    icon: Fish,
  },
  {
    title: "Freshwater Fish",
    description: "Familiar picks for home cooking.",
    image: "/images/cat-freshwater-fish.jpg",
    alt: "Whole freshwater fish on ice with lemon slices",
    icon: Waves,
  },
  {
    title: "Prawns",
    description: "For masalas, fries and biryani.",
    image: "/images/cat-prawns.jpg",
    alt: "Fresh tiger prawns arranged on ice",
    icon: Shell,
  },
  {
    title: "Crabs",
    description: "Made for rich, peppery gravies.",
    image: "/images/cat-crabs.jpg",
    alt: "Fresh blue crabs on ice with lemon",
    icon: Sparkles,
  },
  {
    title: "Squid & Cuttlefish",
    description: "Great for quick, spicy stir-fries.",
    image: "/images/cat-squid.jpg",
    alt: "Fresh cleaned squid on crushed ice",
    icon: ShieldCheck,
  },
  {
    title: "Ready to Cook",
    description: "Less prep, more time to enjoy.",
    image: "/images/cat-ready-to-cook.jpg",
    alt: "Ready to cook salmon fillets on wooden board",
    icon: UtensilsCrossed,
  },
];

export default function SeafoodCollectionSection() {
  return (
    <section
      id="collection"
      className="relative isolate overflow-hidden bg-[#f5fbf7] py-16 sm:py-22 lg:py-24"
    >
      <MinimalCrab className="pointer-events-none absolute right-3 top-3 -z-10 h-12 w-20 rotate-6 opacity-[0.15] sm:h-16 sm:w-28 lg:right-8 lg:top-6 lg:h-20 lg:w-32" color="#087443" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="flex flex-col items-center text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#dff5e6] px-4 py-1.5 text-[13px] font-semibold text-[#065d35]">
            <Fish className="h-4 w-4 text-[#087443]" strokeWidth={2} />
            <span>Fresh &amp; Healthy</span>
          </div>

          <div className="relative inline-flex items-center gap-4 sm:gap-8">
            <LeafPair className="hidden h-7 w-7 sm:block" />
            <h2 className="text-[32px] font-extrabold tracking-[-0.025em] text-[#064e32] sm:text-[40px] lg:text-[44px]">
              Explore Our Seafood Collection
            </h2>
            <LeafPair flip className="hidden h-7 w-7 sm:block" />
          </div>

          <p className="mt-3 max-w-xl text-[15px] text-[#55615c] sm:text-[16px]">
            Discover a variety of fresh seafood options for every meal.
          </p>

          <span className="mt-4 h-1 w-16 rounded-full bg-[#087443]" />
        </div>

        {/* 6-Card Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {categories.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group overflow-hidden rounded-[22px] bg-white shadow-[0_6px_26px_rgba(6,78,50,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(6,78,50,0.12)]"
              >
                <div className="relative h-[200px] w-full">
                  <TiltedCard
                    imageSrc={item.image}
                    altText={item.alt}
                    captionText={item.title}
                    containerWidth="100%"
                    containerHeight="200px"
                    imageWidth="100%"
                    imageHeight="200px"
                    radius={0}
                    rotateAmplitude={10}
                    scaleOnHover={1.04}
                    glare={0.35}
                    shadow={0.3}
                    showTooltip={true}
                    intro={true}
                    introDelay={idx * 70}
                  />
                </div>

                <div className="flex items-center gap-4 p-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#e6f8ec] text-[#087443]">
                    <Icon className="h-6 w-6" strokeWidth={1.8} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-[17px] font-bold text-[#064e32]">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-[13px] leading-[1.45] text-[#5c6963]">
                      {item.description}
                    </p>
                  </div>

                  <a
                    href="#download-app"
                    aria-label={`Explore ${item.title}`}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#087443] text-white transition-colors group-hover:bg-[#065d35]"
                  >
                    <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 flex justify-center">
          <SpecularButton
            href="#download-app"
            size="md"
            radius={999}
            tint="#087443"
            tintOpacity={1}
            textColor="#ffffff"
            lineColor="#a7f3d0"
            baseColor="#065d35"
            className="h-12 px-8 text-[15px] font-semibold"
          >
            <span>Explore All Categories</span>
            <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
          </SpecularButton>
        </div>
      </div>
    </section>
  );
}

