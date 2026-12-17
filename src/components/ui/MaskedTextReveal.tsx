"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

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
  const wrapperRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const [isReady, setIsReady] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element =
      wrapperRef.current ?? headingRef.current ?? paragraphRef.current;
    if (!element) return;

    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let revealFrame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsReady(true);
        if (entry.isIntersecting) {
          observer.unobserve(element);
          revealFrame = window.requestAnimationFrame(() => {
            setIsVisible(true);
          });
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(revealFrame);
    };
  }, []);

  const revealClassName = `masked-text-reveal-scroll ${className} ${
    isReady ? "is-ready" : ""
  } ${
    isVisible ? "is-visible" : ""
  }`;

  if (as === "h2") {
    return (
      <h2 ref={headingRef} className={revealClassName}>
        <span className="masked-text-reveal-content" style={style}>
          {children}
        </span>
      </h2>
    );
  }

  if (as === "p") {
    return (
      <p ref={paragraphRef} className={revealClassName}>
        <span className="masked-text-reveal-content" style={style}>
          {children}
        </span>
      </p>
    );
  }

  return (
    <div ref={wrapperRef} className={revealClassName}>
      <span className="masked-text-reveal-content" style={style}>
        {children}
      </span>
    </div>
  );
}
