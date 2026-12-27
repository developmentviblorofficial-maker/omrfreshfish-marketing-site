import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Fish,
  Gem,
  Headphones,
  Leaf,
  ShieldCheck,
  ShoppingCart,
  Truck,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FaqSection from "../components/FaqSection";
import Reveal from "../components/Reveal";
import ClickSpark from "../components/ClickSpark";
import {
  MinimalCrab,
  MinimalFish,
  MinimalPrawn,
  MinimalShell,
  MinimalSquid,
  SplashDrops,
} from "../components/Decorations";

export const metadata: Metadata = {
  title: "About Us — OMR Fresh Fish",
  description:
    "Learn about OMR Fresh Fish: our mission, vision and commitment to bringing fresh, carefully handled seafood to your home in Chennai's OMR region.",
};

const btnYellow =
  "inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#ffb703] px-7 text-[15px] font-bold text-[#141918] shadow-sm transition-colors hover:bg-[#f5a600]";
const btnOutline =
  "inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-full border-[1.5px] border-[#087443] px-7 text-[15px] font-semibold text-[#087443] transition-colors hover:bg-[#087443] hover:text-white";
const btnGreen =
  "inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#087443] px-7 text-[15px] font-semibold text-white transition-colors hover:bg-[#065d35]";

const commitments = [
  {
    icon: Fish,
    title: "Careful Selection",
    text: "Focus on selecting seafood with attention to quality.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Handling",
    text: "Careful handling and packaging throughout the process.",
  },
  {
    icon: Truck,
    title: "Customer Convenience",
    text: "Making fresh seafood ordering simple and convenient.",
  },
];

const reasons = [
  {
    icon: Fish,
    title: "Seafood Variety",
    text: "Explore a selection of seafood options for different tastes and meals.",
  },
  {
    icon: Gem,
    title: "Quality Focus",
    text: "We prioritize careful selection and quality-focused handling.",
  },
  {
    icon: ShoppingCart,
    title: "Easy Ordering",
    text: "Discover and order seafood conveniently through our mobile application.",
  },
  {
    icon: Headphones,
    title: "Customer Support",
    text: "We aim to provide a helpful and convenient customer experience.",
  },
];

const collection = [
  { label: "Sea Fish", sub: "Fresh & tasty", image: "/images/cat-sea-fish.jpg" },
  { label: "Freshwater Fish", sub: "Pure & natural", image: "/images/cat-freshwater-fish.jpg" },
  { label: "Prawns", sub: "Delicious & fresh", image: "/images/cat-prawns.jpg" },
  { label: "Crabs", sub: "Premium quality", image: "/images/cat-crabs.jpg" },
  { label: "Squid & Cuttlefish", sub: "Tender & fresh", image: "/images/cat-squid.jpg" },
  { label: "Ready to Cook", sub: "Quick & easy", image: "/images/cat-ready-to-cook.jpg" },
];

function Pill({
  children,
  icon: Icon,
  tone = "mint",
}: {
  children: React.ReactNode;
  icon?: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  tone?: "mint" | "soft";
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[12px] font-bold uppercase tracking-wide text-[#065d35] sm:text-[13px] ${
        tone === "mint" ? "bg-[#c9efd7]" : "bg-[#e3f6ea]"
      }`}
    >
      {Icon && <Icon className="h-4 w-4 text-[#087443]" strokeWidth={2} />}
      {children}
    </span>
  );
}

function Wave({ className = "" }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none absolute overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <Image
        src="/images/about/wave.png"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-top"
      />
    </div>
  );
}

function ImageBanner({
  title,
  text,
  image,
  imageClass = "object-cover",
  fullBleed = false,
  children,
}: {
  title: string;
  text: string;
  image: string;
  imageClass?: string;
  fullBleed?: boolean;
  children: React.ReactNode;
}) {
  if (fullBleed) {
    return (
      <div className="relative overflow-hidden rounded-[22px] bg-[#064e32] shadow-[0_16px_40px_rgba(6,78,50,0.18)] sm:rounded-[26px]">
        <Image
          src={image}
          alt=""
          fill
          unoptimized
          sizes="(min-width: 1152px) 1152px, 100vw"
          className="object-cover object-right"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#043922]/90 via-[#064e32]/70 to-[#064e32]/40 md:bg-gradient-to-r md:from-[#043922]/90 md:via-[#064e32]/45 md:via-45% md:to-transparent"
          aria-hidden="true"
        />
        <div className="relative z-10 px-6 py-10 text-center sm:px-10 sm:py-12 md:w-[54%] md:text-left lg:px-12 lg:py-14">
          <h2 className="text-[24px] font-extrabold leading-[1.18] tracking-[-0.02em] text-white sm:text-[32px] lg:text-[38px]">
            {title}
          </h2>
          <p className="mx-auto mt-3.5 max-w-lg text-[14.5px] leading-[1.68] text-[#e0f5e8] sm:text-[16px] md:mx-0">
            {text}
          </p>
          <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center md:justify-start">
            {children}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-[22px] bg-[#064e32] shadow-[0_16px_40px_rgba(6,78,50,0.18)] sm:rounded-[26px]">
      <div className="relative z-10 px-5 py-8 text-center sm:px-10 sm:py-11 md:w-[56%] md:text-left lg:px-12 lg:py-12">
        <h2 className="text-[24px] font-extrabold leading-[1.18] tracking-[-0.02em] text-white sm:text-[32px] lg:text-[38px]">
          {title}
        </h2>
        <p className="mx-auto mt-3.5 max-w-lg text-[14.5px] leading-[1.68] text-[#cfe9da] sm:text-[16px] md:mx-0">
          {text}
        </p>
        <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center md:justify-start">
          {children}
        </div>
      </div>
      <div className="relative h-56 w-full sm:h-64 md:absolute md:inset-y-0 md:right-0 md:h-auto md:w-[52%]">
        <Image
          src={image}
          alt=""
          fill
          sizes="(min-width: 768px) 52vw, 100vw"
          className={imageClass}
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#064e32] via-[#064e32]/25 to-transparent md:bg-gradient-to-r md:from-[#064e32] md:via-[#064e32]/50 md:via-25% md:to-transparent"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

export default function AboutPage() {
  return (
    <ClickSpark
      sparkColor={["#087443", "#ffb703", "#0d9456"]}
      shape="streak"
      sparkCount={10}
      sparkSize={14}
      sparkRadius={34}
      duration={600}
      className="min-h-screen"
      style={{ height: "auto" }}
    >
      <div className="min-h-screen w-full bg-white">
        <Navbar />
        <main>
          {/* Hero */}
          <section
            id="about"
            className="relative isolate overflow-hidden bg-[#eefaf2] pb-16 pt-10 sm:pb-24 sm:pt-14 lg:pb-28 lg:pt-20"
          >
            <MinimalFish className="pointer-events-none absolute right-3 top-3 -z-10 h-12 w-20 rotate-6 opacity-[0.14] sm:h-16 sm:w-28 lg:right-8 lg:top-6 lg:h-20 lg:w-36" color="#087443" />
            <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-5 sm:px-8 lg:grid-cols-2 lg:gap-8 lg:px-10">
              <div className="relative z-10 text-center lg:text-left">
                <Pill>Get to know us</Pill>
                <h1 className="mt-5 text-[30px] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#064e32] sm:text-[42px] lg:text-[46px] xl:text-[52px]">
                  Freshness You Can Trust.
                  <br />
                  <span className="text-[#0a8f52]">Quality You Can Taste.</span>
                </h1>
                <p className="mx-auto mt-5 max-w-lg text-[15px] leading-[1.7] text-[#4c5b55] sm:mt-6 sm:text-[17px] lg:mx-0">
                  At OMR Fresh Fish, we believe that fresh seafood brings people
                  together. Our goal is to make seafood shopping more convenient
                  through a simple and reliable experience.
                </p>
              </div>
              <div className="relative mx-auto w-full max-w-[460px] sm:max-w-[560px] lg:max-w-none">
                <Image
                  src="/images/about/hero-seafood.png"
                  alt="Fresh fish, salmon, squid, prawns and mussels on ice"
                  width={1501}
                  height={1048}
                  priority
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="h-auto w-full"
                />
              </div>
            </div>
            <Wave className="inset-x-0 bottom-0 h-12 opacity-60 sm:h-16 lg:h-20" />
          </section>

          {/* Who we are */}
          <Reveal>
            <section className="relative isolate overflow-hidden bg-white py-14 sm:py-20 lg:py-24">
              <MinimalPrawn className="pointer-events-none absolute left-3 top-3 -z-10 h-12 w-20 -rotate-6 -scale-x-100 opacity-[0.14] sm:h-16 sm:w-28 lg:left-8 lg:top-6 lg:h-20 lg:w-36" color="#087443" />
              <Wave className="bottom-0 right-0 h-24 w-[70%] opacity-90 sm:h-36 lg:w-[45%]" />
              <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-10">
                <div className="mx-auto w-full max-w-[440px] sm:max-w-[520px] lg:col-span-6 lg:max-w-none">
                  <Image
                    src="/images/about/who-we-are.png"
                    alt="Two fresh fish on ice with lemon and tomatoes"
                    width={915}
                    height={700}
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="h-auto w-full"
                  />
                </div>
                <div className="text-center lg:col-span-6 lg:text-left">
                  <Pill icon={Fish} tone="soft">
                    Get to know us
                  </Pill>
                  <h2 className="mt-5 text-[32px] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#064e32] sm:text-[42px] lg:text-[50px]">
                    Who We <span className="text-[#2aa566]">Are</span>
                  </h2>
                  <p className="mx-auto mt-4 max-w-xl text-[15px] leading-[1.75] text-[#55615c] sm:mt-5 sm:text-[17px] lg:mx-0">
                    OMR Fresh Fish is focused on bringing seafood shopping closer
                    to your home. We aim to make discovering and ordering seafood
                    convenient while maintaining a strong focus on product quality
                    and customer experience.
                  </p>
                  <div className="mt-7 flex justify-center sm:mt-8 lg:justify-start">
                    <Link href="/#collection" className={btnYellow}>
                      Explore Our Experience
                      <ArrowRight className="h-4 w-4" strokeWidth={2.4} />
                    </Link>
                  </div>
                </div>
              </div>
            </section>
          </Reveal>

          {/* Mission & Vision */}
          <Reveal>
            <section className="relative isolate overflow-hidden bg-white pb-14 sm:pb-20 lg:pb-24">
              <MinimalShell className="pointer-events-none absolute right-3 top-0 -z-10 h-12 w-16 rotate-6 opacity-[0.14] sm:h-16 sm:w-24 lg:right-8 lg:h-20 lg:w-24" color="#087443" />
              <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-5 sm:px-8 lg:grid-cols-2 lg:px-10">
                {[
                  {
                    label: "Our Mission",
                    title: "Making Fresh Seafood",
                    accent: "Accessible.",
                    text: "Our mission is to simplify seafood shopping by bringing convenient ordering and carefully selected seafood options closer to customers.",
                    image: "/images/about/mission.png",
                    w: 361,
                    h: 385,
                  },
                  {
                    label: "Our Vision",
                    title: "Building a Better",
                    accent: "Seafood Experience.",
                    text: "Our vision is to become a trusted choice for seafood shopping by focusing on quality, convenience and customer satisfaction.",
                    image: "/images/about/vision.png",
                    w: 317,
                    h: 395,
                  },
                ].map((card) => (
                  <div
                    key={card.label}
                    className="relative flex flex-col items-center gap-5 overflow-hidden rounded-[22px] border border-[#e5f2ea] bg-white p-6 shadow-[0_10px_34px_rgba(6,78,50,0.07)] sm:flex-row sm:gap-7 sm:rounded-[24px] sm:p-8"
                  >
                    <Wave className="inset-x-0 bottom-0 h-12 opacity-70" />
                    <Image
                      src={card.image}
                      alt=""
                      width={card.w}
                      height={card.h}
                      sizes="(min-width: 1024px) 180px, 160px"
                      className="relative z-10 h-auto w-[140px] shrink-0 sm:w-[165px] lg:w-[180px]"
                    />
                    <div className="relative z-10 text-center sm:text-left">
                      <span className="mx-auto mb-3 block h-[2px] w-16 bg-[#0a8f52] sm:mx-0" />
                      <p className="text-[16px] font-semibold text-[#0a8f52] sm:text-[17px]">
                        {card.label}
                      </p>
                      <h3 className="mt-1.5 text-[22px] font-extrabold leading-[1.22] tracking-[-0.02em] text-[#064e32] sm:text-[26px]">
                        {card.title}{" "}
                        <span className="text-[#0a8f52]">{card.accent}</span>
                      </h3>
                      <p className="mt-3 text-[14.5px] leading-[1.68] text-[#3f4c46]">
                        {card.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>

          {/* Commitment */}
          <Reveal>
            <section className="relative isolate overflow-hidden bg-white pb-14 sm:pb-20 lg:pb-24">
              <MinimalCrab className="pointer-events-none absolute bottom-3 left-3 -z-10 h-12 w-20 -rotate-6 opacity-[0.14] sm:h-16 sm:w-28 lg:bottom-6 lg:left-8 lg:h-20 lg:w-32" color="#087443" />
              <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-10">
                <div className="text-center lg:col-span-7 lg:text-left">
                  <Pill icon={Leaf} tone="soft">
                    Our Commitment
                  </Pill>
                  <h2 className="mt-5 text-[28px] font-extrabold leading-[1.16] tracking-[-0.025em] text-[#064e32] sm:text-[36px] lg:text-[42px]">
                    Freshness Is at the Heart
                    <br className="hidden sm:block" /> of{" "}
                    <span className="text-[#0a8f52]">Everything We Do.</span>
                  </h2>
                  <p className="mx-auto mt-4 max-w-xl text-[15px] leading-[1.7] text-[#55615c] sm:mt-5 sm:text-[16px] lg:mx-0">
                    We believe quality begins with careful selection and
                    continues through responsible handling and packaging.
                  </p>
                  <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {commitments.map((item) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={item.title}
                          className="rounded-2xl border border-[#e8f1eb] bg-white p-5 text-center shadow-[0_6px_22px_rgba(6,78,50,0.05)]"
                        >
                          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#dff5e6] text-[#087443]">
                            <Icon className="h-6 w-6" strokeWidth={1.8} />
                          </span>
                          <h3 className="mt-3.5 text-[15px] font-bold text-[#064e32]">
                            {item.title}
                          </h3>
                          <p className="mt-1.5 text-[13px] leading-[1.6] text-[#55615c]">
                            {item.text}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div className="relative mx-auto w-full max-w-[400px] sm:max-w-[460px] lg:col-span-5 lg:ml-0 lg:-mr-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))] lg:max-w-none">
                  <SplashDrops className="pointer-events-none absolute left-2 top-8 z-10 h-12 w-12 -rotate-45 sm:left-4 sm:top-10 sm:h-14 sm:w-14" />
                  <Image
                    src="/images/about/commitment.png"
                    alt="Fresh prawns on ice with lemon and parsley"
                    width={819}
                    height={887}
                    sizes="(min-width: 1024px) 44vw, 100vw"
                    className="h-auto w-full"
                  />
                </div>
              </div>
            </section>
          </Reveal>

          {/* Why customers choose */}
          <Reveal>
            <section className="relative isolate overflow-hidden bg-[#f8fcfa] py-16 sm:py-20">
              <MinimalSquid className="pointer-events-none absolute right-3 top-3 -z-10 h-12 w-20 rotate-6 opacity-[0.14] sm:h-16 sm:w-28 lg:right-8 lg:top-6 lg:h-20 lg:w-36" color="#087443" />
              <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
                <div className="text-center">
                  <h2 className="text-[28px] font-extrabold tracking-[-0.02em] text-[#064e32] sm:text-[34px]">
                    Why Customers Choose OMR Fresh Fish
                  </h2>
                  <p className="mt-3 text-[15px] text-[#55615c] sm:text-[16px]">
                    Discover a more convenient way to bring seafood to your
                    table.
                  </p>
                </div>
                <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {reasons.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.title}
                        className="rounded-2xl border border-[#e8f1eb] bg-white p-6 text-center shadow-[0_6px_22px_rgba(6,78,50,0.05)]"
                      >
                        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#dff5e6] text-[#087443]">
                          <Icon className="h-5 w-5" strokeWidth={1.8} />
                        </span>
                        <h3 className="mt-3.5 text-[16px] font-bold text-[#064e32]">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-[13.5px] leading-[1.6] text-[#55615c]">
                          {item.text}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          </Reveal>

          {/* Collection */}
          <Reveal>
            <section className="relative isolate overflow-hidden bg-white py-16 sm:py-20">
              <MinimalFish className="pointer-events-none absolute left-3 top-3 -z-10 h-12 w-20 -rotate-6 -scale-x-100 opacity-[0.13] sm:h-16 sm:w-28 lg:left-8 lg:top-6 lg:h-20 lg:w-36" color="#087443" />
              <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
                <div className="text-center">
                  <Pill icon={Fish} tone="soft">
                    Our Seafood Collection
                  </Pill>
                  <h2 className="mt-5 text-[28px] font-extrabold tracking-[-0.025em] text-[#064e32] sm:text-[36px]">
                    Something Fresh for Every{" "}
                    <span className="text-[#0a8f52]">Seafood Lover.</span>
                  </h2>
                  <p className="mt-3 text-[15px] text-[#55615c] sm:text-[16px]">
                    From everyday favourites to special seafood choices, explore
                    a variety of options.
                  </p>
                </div>
                <div className="mt-10 grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3 lg:grid-cols-6">
                  {collection.map((item) => (
                    <Link
                      key={item.label}
                      href="/#collection"
                      className="group overflow-hidden rounded-2xl bg-white shadow-[0_8px_26px_rgba(6,78,50,0.09)] transition-transform hover:-translate-y-1"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden">
                        <Image
                          src={item.image}
                          alt={item.label}
                          fill
                          sizes="(min-width: 1024px) 16vw, (min-width: 768px) 30vw, 46vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="flex flex-col items-center px-2.5 pb-4 pt-3.5 text-center sm:px-3">
                        <h3 className="text-[13.5px] font-bold leading-snug text-[#064e32] sm:text-[14.5px]">
                          {item.label}
                        </h3>
                        <p className="mt-0.5 text-[12px] text-[#66726c] sm:text-[12.5px]">
                          {item.sub}
                        </p>
                        <span className="mt-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#dff5e6] text-[#087443]">
                          <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
                <div className="mt-10 flex justify-center">
                  <Link href="/#collection" className={btnYellow}>
                    Explore Seafood
                    <ArrowRight className="h-4 w-4" strokeWidth={2.4} />
                  </Link>
                </div>
              </div>
            </section>
          </Reveal>

          {/* Good food banner */}
          <Reveal>
            <section className="bg-white pb-16 sm:pb-20">
              <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
                <ImageBanner
                  title="Good Food Starts with Quality."
                  text="Whether it's a family meal or a special occasion, we want to make your seafood experience easier and more enjoyable."
                  image="/images/about/banner-salmon-v2.jpg"
                  fullBleed
                >
                  <Link href="/" className={btnYellow}>
                    Discover OMR Fresh Fish
                    <ArrowRight className="h-4 w-4" strokeWidth={2.4} />
                  </Link>
                </ImageBanner>
              </div>
            </section>
          </Reveal>

          {/* App */}
          <Reveal>
            <section
              id="download-app"
              className="relative isolate overflow-hidden bg-[#e3f6ea] pb-0 pt-14 sm:pt-18 lg:pt-12"
            >
              <MinimalCrab className="pointer-events-none absolute bottom-3 left-3 -z-10 h-12 w-20 -rotate-6 opacity-[0.15] sm:h-16 sm:w-28 lg:bottom-6 lg:left-8 lg:h-20 lg:w-32" color="#087443" />
              <div className="mx-auto grid max-w-7xl grid-cols-1 items-end gap-8 px-5 sm:px-8 lg:grid-cols-2 lg:gap-10 lg:px-10">
                <div className="pb-6 text-center lg:self-center lg:pb-14 lg:pl-10 lg:text-left">
                  <h2 className="text-[32px] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#064e32] sm:text-[44px] lg:text-[48px]">
                    Your Favourite Seafood, Just a Tap Away.
                  </h2>
                  <p className="mx-auto mt-4 max-w-md text-[15px] leading-[1.7] text-[#4c5b55] sm:mt-5 sm:text-[16px] lg:mx-0">
                    Explore our seafood selection, discover offers and enjoy
                    convenient ordering through the OMR Fresh Fish mobile app.
                  </p>
                  <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center lg:justify-start">
                    <Link href="/#download-app" className={btnGreen}>
                      Download the App
                    </Link>
                    <Link href="/#collection" className={btnOutline}>
                      Start Shopping
                    </Link>
                  </div>
                  <div className="mt-4 flex flex-wrap justify-center gap-3 lg:justify-start">
                    {["Google Play", "App Store"].map((store) => (
                      <span
                        key={store}
                        className="inline-flex h-10 items-center rounded-lg border border-[#84a695] bg-white/60 px-4 text-[13px] font-bold text-[#141918]"
                      >
                        {store}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="relative mx-auto h-[380px] w-full max-w-[340px] sm:h-[460px] sm:max-w-[400px] lg:h-[520px] lg:max-w-[460px]">
                  <Image
                    src="/images/about/app-phone.png"
                    alt="Hand holding a phone showing the OMR Fresh Fish app"
                    fill
                    sizes="(min-width: 1024px) 460px, (min-width: 640px) 400px, 340px"
                    className="object-contain object-bottom"
                  />
                </div>
              </div>
            </section>
          </Reveal>

          {/* FAQ */}
          <Reveal>
            <FaqSection />
          </Reveal>

          {/* CTA */}
          <Reveal>
            <section className="relative isolate overflow-hidden bg-white py-14 sm:py-20">
              <MinimalPrawn className="pointer-events-none absolute right-3 top-3 -z-10 h-12 w-20 rotate-6 opacity-[0.14] sm:h-16 sm:w-28 lg:right-8 lg:top-6 lg:h-20 lg:w-36" color="#087443" />
              <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
                <ImageBanner
                  title="Experience Fresh Seafood Shopping with OMR Fresh Fish."
                  text="Discover a convenient way to bring seafood to your home."
                  image="/images/about/cta-plate.png"
                  imageClass="object-cover object-center"
                >
                  <Link href="/#collection" className={btnYellow}>
                    Shop Now
                    <ArrowRight className="h-4 w-4" strokeWidth={2.4} />
                  </Link>
                  <Link
                    href="/#download-app"
                    className="inline-flex h-12 w-full sm:w-auto items-center justify-center rounded-full border-[1.5px] border-white px-7 text-[15px] font-semibold text-white transition-colors hover:bg-white hover:text-[#064e32]"
                  >
                    Download App
                  </Link>
                </ImageBanner>
              </div>
            </section>
          </Reveal>
        </main>
        <Footer />
      </div>
    </ClickSpark>
  );
}
