import React from "react";

export function BrandLogo({
  light = false,
  size = "md",
}: {
  light?: boolean;
  size?: "sm" | "md";
}) {
  const boxSize = size === "sm" ? "h-8 w-8 rounded-lg" : "h-9 w-9 rounded-xl";
  const iconSize = size === "sm" ? "h-4 w-4" : "h-5 w-5";
  const textSize = size === "sm" ? "text-base" : "text-[17px]";

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className={`${boxSize} flex items-center justify-center ${
          light ? "bg-[#0d9456]" : "bg-[#087443]"
        } text-white shadow-sm`}
      >
        <svg
          className={iconSize}
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M21.5 12c-1.8 2.9-5.1 5-9.2 5-2.1 0-4-.5-5.6-1.4L3 17.5l1.2-3.4C3.5 13.4 3 12.7 3 12s.5-1.4 1.2-2.1L3 6.5l3.7 1.9C8.3 7.5 10.2 7 12.3 7c4.1 0 7.4 2.1 9.2 5zm-6-.8a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z" />
        </svg>
      </span>
      <span
        className={`${textSize} font-bold tracking-tight ${
          light ? "text-white" : "text-[#087443]"
        }`}
      >
        OMR Fresh Fish
      </span>
    </span>
  );
}

export function SplashDrops({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 56 56"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M14 26C10.5 17 11 9 14.5 7.5C18 6 20 14 16 25.5C15.5 26.8 14.5 27.1 14 26Z"
        fill="#088a50"
      />
      <path
        d="M25 32C28 21.5 34.5 15.5 38 17.5C41.5 19.5 37.5 27 27 33.5C25.5 34.2 24.5 33.4 25 32Z"
        fill="#088a50"
      />
      <path
        d="M31 41C38.5 37 46 37 47.5 40.5C49 44 41 46.5 31.5 43.5C30 43 29.8 41.7 31 41Z"
        fill="#088a50"
      />
    </svg>
  );
}

export function LeafPair({
  flip = false,
  className = "",
}: {
  flip?: boolean;
  className?: string;
}) {
  return (
    <svg
      className={`${className} ${flip ? "-scale-x-100" : ""}`}
      viewBox="0 0 36 32"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M26 4C20.5 4.5 16.5 9.5 17 16C22.5 15.5 26.5 10.5 26 4Z"
        fill="#0a8750"
      />
      <path
        d="M4 17C9.5 14.5 16 17.5 18 24C12.5 26.5 6 23.5 4 17Z"
        fill="#0a8750"
      />
    </svg>
  );
}

export function BurstRays({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M8 14L20 6"
        stroke="#ffb703"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M12 22L28 19"
        stroke="#ffb703"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M10 30L22 36"
        stroke="#ffb703"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function MinimalFish({
  className = "",
  color = "#087443",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 96 56"
      fill="none"
      stroke={color}
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ overflow: "visible" }}
    >
      <g className="fish-swim">
        {/* body */}
        <path d="M8 28C20 12 44 8 62 22V34C44 48 20 44 8 28Z" />
        {/* wagging tail */}
        <path
          className="fish-tail"
          d="M62 22L88 8V48L62 34"
        />
        {/* gill */}
        <path d="M30 20C34 25 34 31 30 36" />
        {/* eye */}
        <circle cx="19" cy="26" r="1.5" fill={color} stroke="none" />
      </g>
    </svg>
  );
}

export function OutlineFishWatermark({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 180 96"
      fill="none"
      aria-hidden="true"
      style={{ overflow: "visible" }}
    >
      <g className="fish-swim">
        <path
          d="M138 48C122 26 95 16 68 18C42 20 22 34 12 48C22 62 42 76 68 78C95 80 122 70 138 48Z"
          stroke="#cde9d7"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          className="fish-watermark-tail"
          d="M138 48L168 24V72L138 48Z"
          stroke="#cde9d7"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <circle cx="44" cy="44" r="3.5" fill="#cde9d7" />
        <path
          d="M70 30C78 40 78 56 70 66"
          stroke="#cde9d7"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>
      <path
        d="M4 86C24 80 44 92 64 86C84 80 104 92 124 86C144 80 162 90 176 86"
        stroke="#cde9d7"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

