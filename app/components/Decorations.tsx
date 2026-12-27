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

export function MinimalPrawn({
  className = "",
  color = "#087443",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 96 64"
      fill="none"
      stroke={color}
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ overflow: "visible" }}
    >
      <g className="prawn-glide">
        {/* antennae */}
        <path d="M18 22C10 14 14 6 24 8" />
        <path d="M16 26C6 22 4 14 10 8" />
        {/* curved segmented body */}
        <path d="M18 24C34 12 62 14 72 30C76 37 72 46 62 48C50 50 44 42 48 34C50 28 38 24 24 30Z" />
        <path d="M40 16C42 22 42 27 38 30" />
        <path d="M56 18C55 24 53 29 49 32" />
        {/* legs */}
        <path d="M28 30L24 40M36 30L33 41M44 33L42 43" />
        {/* tail fan */}
        <path className="fish-tail" d="M62 48L78 52M62 48L70 58" style={{ transformOrigin: "62px 48px" }} />
        {/* eye */}
        <circle cx="24" cy="23" r="1.5" fill={color} stroke="none" />
      </g>
    </svg>
  );
}

export function MinimalCrab({
  className = "",
  color = "#087443",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 96 68"
      fill="none"
      stroke={color}
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ overflow: "visible" }}
    >
      <g className="crab-scuttle">
        {/* shell body */}
        <ellipse cx="48" cy="38" rx="22" ry="15" />
        {/* eyes */}
        <path d="M39 24L37 16M57 24L59 16" />
        <circle cx="37" cy="14" r="2" fill={color} stroke="none" />
        <circle cx="59" cy="14" r="2" fill={color} stroke="none" />
        {/* claws */}
        <g className="crab-claw-left">
          <path d="M28 32L18 22C12 16 14 8 22 10L19 16L25 14" />
        </g>
        <g className="crab-claw-right">
          <path d="M68 32L78 22C84 16 82 8 74 10L77 16L71 14" />
        </g>
        {/* legs */}
        <path d="M27 42L14 48L10 58M29 47L18 56M69 42L82 48L86 58M67 47L78 56" />
      </g>
    </svg>
  );
}

export function MinimalSquid({
  className = "",
  color = "#087443",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 96 64"
      fill="none"
      stroke={color}
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ overflow: "visible" }}
    >
      <g className="squid-glide">
        {/* mantle & fins */}
        <path d="M18 32C28 16 54 12 72 20L86 12L80 32L86 52L72 44C54 52 28 48 18 32Z" />
        {/* eye */}
        <circle cx="36" cy="30" r="2" fill={color} stroke="none" />
        {/* tentacles */}
        <g className="squid-tentacles">
          <path d="M18 26C12 22 8 26 4 22" />
          <path d="M18 32C11 32 9 36 3 34" />
          <path d="M18 38C12 42 8 40 4 46" />
        </g>
      </g>
    </svg>
  );
}

export function MinimalShell({
  className = "",
  color = "#087443",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 80 72"
      fill="none"
      stroke={color}
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ overflow: "visible" }}
    >
      <g className="shell-bob">
        {/* scalloped top */}
        <path d="M12 40C8 24 22 10 40 10C58 10 72 24 68 40L52 56H28L12 40Z" />
        {/* hinge base */}
        <path d="M24 56L28 62H52L56 56" />
        {/* ribs */}
        <path d="M40 10V56M26 14L34 56M54 14L46 56" />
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

