import React from "react";
import { MinimalCrab } from "./Decorations";
import { Star } from "lucide-react";
import ReflectiveCard from "./ReflectiveCard";

const placeholders = [1, 2, 3];

export default function TestimonialsSection() {
  return (
    <section className="relative isolate overflow-hidden bg-white py-16 sm:py-22">
      <MinimalCrab className="pointer-events-none absolute bottom-3 left-3 -z-10 h-12 w-20 -rotate-6 opacity-[0.14] sm:h-16 sm:w-28 lg:bottom-6 lg:left-8 lg:h-20 lg:w-32" color="#087443" />
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <h2 className="text-[32px] font-extrabold tracking-[-0.025em] text-[#141918] sm:text-[38px]">
          What Our Customers Say
        </h2>
        <p className="mt-2.5 text-[15px] text-[#5c6963]">
          Sample layout: these are placeholders, not real reviews.
        </p>

        <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-3">
          {placeholders.map((num) => (
            <ReflectiveCard
              key={num}
              theme="light"
              tint="#d9f3e2"
              width="100%"
              height="clamp(210px, 26vw, 270px)"
              radius={20}
              roughness={0.3}
              blurStrength={6}
              glare={0.6}
              tiltStrength={8}
              intro={false}
            >
              <div className="mb-3.5 flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 text-[#a37d16]"
                    strokeWidth={1.8}
                  />
                ))}
              </div>
              <p className="text-[14px] leading-[1.6] text-[#3f4c46]">
                [Placeholder testimonial: add a real customer&apos;s words here,
                with their permission.]
              </p>
              <div className="mt-auto flex items-center gap-3">
                <span className="h-9 w-9 shrink-0 rounded-full bg-[#dff5e6]" />
                <span className="text-[14px] font-bold text-[#141918]">
                  [Customer name {num}]
                </span>
              </div>
            </ReflectiveCard>
          ))}
        </div>
      </div>
    </section>
  );
}

