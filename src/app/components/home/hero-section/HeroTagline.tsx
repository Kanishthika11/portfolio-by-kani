"use client";
import { useEffect, useState } from "react";

const pillars = [
  { prefix: "Building with", highlight: "Code." },
  { prefix: "Exploring with", highlight: "AI." },
  { prefix: "Driven by", highlight: "Data." },
];

const HeroTagline = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % pillars.length);
    }, 2400);

    return () => clearInterval(timer);
  }, []);

  const current = pillars[index];

  return (
    <p
      className="text-xl md:text-2xl lg:text-[26px] font-bold text-black leading-snug overflow-hidden h-[1.45em] flex items-center"
      aria-label="Building with Code. Exploring with AI. Driven by Data."
    >
      <span
        key={index}
        className="hero-word-swap inline-flex items-baseline gap-2 whitespace-nowrap"
      >
        <span>{current.prefix}</span>
        <span className="text-[#2A8C8C]">{current.highlight}</span>
      </span>
    </p>
  );
};

export default HeroTagline;
