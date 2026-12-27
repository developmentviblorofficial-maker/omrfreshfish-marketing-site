import React from "react";
import { MinimalFish } from "./Decorations";
import SpecularButton from "./SpecularButton";
import Image from "next/image";
import { ArrowRight, Bell, ChevronDown, MapPin, Plus, Search } from "lucide-react";

const miniCategories = [
  { label: "Sea Fish", image: "/images/cat-sea-fish.jpg" },
  { label: "Freshwater Fish", image: "/images/cat-freshwater-fish.jpg" },
  { label: "Prawns", image: "/images/cat-prawns.jpg" },
  { label: "Crabs", image: "/images/cat-crabs.jpg" },
  { label: "Squid", image: "/images/cat-squid.jpg" },
];

const bestSellers = [
  {
    name: "Seer Fish",
    weight: "500 g",
    price: "₹649",
    oldPrice: "₹749",
    image: "/images/cat-sea-fish.jpg",
  },
  {
    name: "Vanjaram Fish",
    weight: "500 g",
    price: "₹499",
    oldPrice: "₹599",
    image: "/images/discover-fish.jpg",
  },
];

export default function AppMockupSection() {
  return (
    <section
      id="download-app"
      className="relative isolate overflow-hidden bg-[#e8f8ed] py-16 sm:py-22 lg:py-26"
    >
      <MinimalFish className="pointer-events-none absolute bottom-3 left-3 -z-10 h-12 w-20 -rotate-6 opacity-[0.16] sm:h-16 sm:w-28 lg:bottom-6 lg:left-8 lg:h-20 lg:w-36" color="#087443" />
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-10">
        {/* Left Copy */}
        <div className="lg:col-span-6">
          <h2 className="text-[36px] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#141918] sm:text-[44px] lg:text-[48px]">
            Fresh Seafood Shopping,
            <br />
            Just a Tap Away!
          </h2>

          <p className="mt-5 max-w-md text-[16px] leading-[1.68] text-[#4d5e56]">
            Discover seafood, explore exciting offers and enjoy a convenient
            ordering experience with the OMR Fresh Fish mobile app.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-3.5 sm:flex sm:flex-wrap sm:items-center sm:gap-4">
            <SpecularButton
              href="#footer"
              size="md"
              radius={999}
              tint="#087443"
              tintOpacity={1}
              textColor="#ffffff"
              lineColor="#a7f3d0"
              baseColor="#065d35"
              className="h-12 px-7 text-[15px] font-semibold"
            >
              Download the App
            </SpecularButton>
            <SpecularButton
              href="#collection"
              size="md"
              radius={999}
              tint="#ffffff"
              tintOpacity={0.35}
              textColor="#087443"
              lineColor="#087443"
              baseColor="#087443"
              className="h-12 px-7 text-[15px] font-semibold"
            >
              Start Shopping
            </SpecularButton>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a
              href="#footer"
              className="inline-flex h-11 items-center justify-center rounded-xl border border-[#84a695] bg-white/40 px-5 text-[14px] font-semibold text-[#141918] transition-colors hover:border-[#087443] hover:bg-white"
            >
              Google Play
            </a>
            <a
              href="#footer"
              className="inline-flex h-11 items-center justify-center rounded-xl border border-[#84a695] bg-white/40 px-5 text-[14px] font-semibold text-[#141918] transition-colors hover:border-[#087443] hover:bg-white"
            >
              App Store
            </a>
          </div>
        </div>

        {/* Right Phone Mockup */}
        <div className="flex justify-center lg:col-span-6">
          <div className="relative w-[305px] rounded-[46px] border-[7px] border-[#3d1c2e] bg-white p-2 shadow-[0_28px_70px_rgba(6,78,50,0.22)] sm:w-[325px]">
            {/* Dynamic Island */}
            <div className="mx-auto mb-2 mt-1 h-5 w-24 rounded-full bg-[#1a1a1a]" />

            {/* App Screen */}
            <div className="overflow-hidden rounded-[34px] bg-[#f7faf8]">
              {/* Top App Header */}
              <div className="bg-gradient-to-br from-[#dff6e7] via-[#eafaf0] to-[#b8e8c9] px-3.5 pb-3 pt-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#087443] text-white">
                      <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M21.5 12c-1.8 2.9-5.1 5-9.2 5-2.1 0-4-.5-5.6-1.4L3 17.5l1.2-3.4C3.5 13.4 3 12.7 3 12s.5-1.4 1.2-2.1L3 6.5l3.7 1.9C8.3 7.5 10.2 7 12.3 7c4.1 0 7.4 2.1 9.2 5zm-6-.8a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z" />
                      </svg>
                    </span>
                    <span className="text-[13px] font-bold text-[#064e32]">
                      OMR Fresh Fish
                    </span>
                  </div>
                  <div className="relative flex h-7 w-7 items-center justify-center rounded-full bg-white shadow-sm">
                    <Bell className="h-3.5 w-3.5 text-[#064e32]" />
                    <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-[#ffb703]" />
                  </div>
                </div>

                <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#087443] px-2.5 py-1 text-[10px] font-semibold text-white">
                  <MapPin className="h-3 w-3" />
                  <span>Chennai, OMR</span>
                  <ChevronDown className="h-3 w-3" />
                </div>

                {/* Search */}
                <div className="mt-2.5 flex items-center gap-2 rounded-full bg-white px-3 py-2 shadow-sm">
                  <Search className="h-3.5 w-3.5 text-[#6f7e77]" />
                  <span className="text-[11px] text-[#7c8b84]">
                    Search for fish, seafood &amp; more
                  </span>
                </div>
              </div>

              {/* Promo Hero Banner */}
              <div className="px-3 pt-3">
                <div className="relative h-[126px] overflow-hidden rounded-2xl bg-[#0b3d26]">
                  <Image
                    src="/images/hero-seafood.jpg"
                    alt="Fresh Fish and Seafood promo"
                    fill
                    sizes="300px"
                    className="object-cover opacity-55"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#072b1b]/95 via-[#072b1b]/70 to-transparent" />
                  <div className="relative z-10 flex h-full flex-col justify-center p-3.5">
                    <p className="text-[14px] font-extrabold leading-tight text-white">
                      Fresh Fish
                      <br />
                      &amp; Seafood
                    </p>
                    <p className="mt-1 max-w-[140px] text-[9px] leading-snug text-[#d9f3e2]">
                      Fresh Catch. Fresh Quality. Delivered to Your Door.
                    </p>
                    <span className="mt-2 inline-flex w-fit items-center gap-1 rounded-full bg-[#ffb703] px-2.5 py-1 text-[9px] font-bold text-[#141918]">
                      Shop Now <ArrowRight className="h-2.5 w-2.5" />
                    </span>
                  </div>
                </div>

                {/* Dots */}
                <div className="mt-2 flex items-center justify-center gap-1">
                  <span className="h-1 w-4 rounded-full bg-[#087443]" />
                  <span className="h-1 w-1 rounded-full bg-[#bdd8c7]" />
                  <span className="h-1 w-1 rounded-full bg-[#bdd8c7]" />
                </div>
              </div>

              {/* Shop by Category */}
              <div className="px-3 pt-2.5">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-[12px] font-bold text-[#141918]">
                    Shop by Category
                  </span>
                  <span className="text-[10px] font-semibold text-[#087443]">
                    See All →
                  </span>
                </div>
                <div className="grid grid-cols-5 gap-1.5">
                  {miniCategories.map((cat) => (
                    <div key={cat.label} className="flex flex-col items-center text-center">
                      <div className="relative h-10 w-10 overflow-hidden rounded-xl border border-[#e3efe7] bg-white">
                        <Image
                          src={cat.image}
                          alt={cat.label}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      </div>
                      <span className="mt-1 text-[8px] font-semibold leading-tight text-[#33403a]">
                        {cat.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Best Sellers */}
              <div className="px-3 pb-3 pt-3.5">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-[12px] font-bold text-[#141918]">
                    Best Sellers
                  </span>
                  <span className="text-[10px] font-semibold text-[#087443]">
                    See All →
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {bestSellers.map((prod) => (
                    <div
                      key={prod.name}
                      className="overflow-hidden rounded-xl border border-[#e5efe8] bg-white p-1.5 shadow-sm"
                    >
                      <div className="relative h-[68px] w-full overflow-hidden rounded-lg">
                        <Image
                          src={prod.image}
                          alt={prod.name}
                          fill
                          sizes="130px"
                          className="object-cover"
                        />
                        <span className="absolute left-1.5 top-1.5 rounded-full bg-[#087443] px-1.5 py-0.5 text-[7px] font-bold text-white">
                          Fresh
                        </span>
                      </div>
                      <p className="mt-1.5 text-[10px] font-bold text-[#141918]">
                        {prod.name}
                      </p>
                      <p className="text-[8px] text-[#6d7c75]">{prod.weight}</p>
                      <div className="mt-1 flex items-center justify-between">
                        <div className="flex items-baseline gap-1">
                          <span className="text-[10px] font-extrabold text-[#141918]">
                            {prod.price}
                          </span>
                          <span className="text-[8px] text-[#95a39c] line-through">
                            {prod.oldPrice}
                          </span>
                        </div>
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#ffb703] text-[#141918]">
                          <Plus className="h-3 w-3" strokeWidth={2.5} />
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

