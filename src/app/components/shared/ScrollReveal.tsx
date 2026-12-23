"use client";
import React, { useEffect, useRef, useState } from "react";

export type RevealVariant =
  | "rise"
  | "blur-in"
  | "slide-left"
  | "slide-right"
  | "zoom-soft"
  | "flip-up"
  | "clip-up";

interface ScrollRevealProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
  immediate?: boolean;
}

const ScrollReveal = ({
  children,
  variant = "rise",
  delay = 0,
  className = "",
  immediate = false,
}: ScrollRevealProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(immediate);

  useEffect(() => {
    if (immediate) {
      const id = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(id);
    }

    const node = ref.current;
    if (!node) return;

    // Immediately show if already in or above the viewport (e.g. anchor jump)
    const checkInitial = () => {
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight + 40) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (checkInitial()) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
          setVisible(true);
          observer.unobserve(node);
        }
      },
      {
        threshold: 0,
        rootMargin: "0px 0px -10px 0px",
      }
    );

    observer.observe(node);

    const onScroll = () => {
      if (checkInitial()) {
        observer.unobserve(node);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [immediate]);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal reveal-${variant} ${visible ? "is-visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
};

export default ScrollReveal;
