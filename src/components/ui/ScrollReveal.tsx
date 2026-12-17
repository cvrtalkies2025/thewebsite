"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function ScrollReveal({
  children,
  className = "",
  delay = 0,
}: ScrollRevealProps) {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("is-visible");
          element.classList.remove("is-pending");
          observer.unobserve(element);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    element.classList.add("is-pending");
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const style: CSSProperties & { "--scroll-reveal-delay": string } = {
    "--scroll-reveal-delay": `${delay}ms`,
  };

  return (
    <div
      ref={elementRef}
      className={`scroll-reveal ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}
