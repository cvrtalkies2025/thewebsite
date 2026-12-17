"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

interface MaskedTextRevealProps {
  children: ReactNode;
  as?: "span" | "h2" | "p";
  className?: string;
  style?: CSSProperties;
}

export function MaskedTextReveal({
  children,
  as = "span",
  className = "",
  style,
}: MaskedTextRevealProps) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const element =
      spanRef.current ?? headingRef.current ?? paragraphRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("is-visible");
          observer.unobserve(element);
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const revealClassName = `masked-text-reveal-scroll ${className}`;

  if (as === "h2") {
    return (
      <h2 ref={headingRef} className={revealClassName} style={style}>
        {children}
      </h2>
    );
  }

  if (as === "p") {
    return (
      <p ref={paragraphRef} className={revealClassName} style={style}>
        {children}
      </p>
    );
  }

  return (
    <span ref={spanRef} className={revealClassName} style={style}>
      {children}
    </span>
  );
}
