"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const footerSlides = [
  "/katrankaari/footer-story/footer-story-02.webp",
  "/katrankaari/footer-story/footer-story-03.webp",
  "/katrankaari/footer-story/footer-story-04.webp",
  "/katrankaari/footer-story/footer-story-05.webp",
  "/katrankaari/footer-story/footer-story-06.webp",
  "/katrankaari/footer-story/footer-story-07.webp",
  "/katrankaari/footer-story/footer-story-08.webp",
  "/katrankaari/footer-story/footer-story-09.webp",
  "/katrankaari/footer-story/footer-story-10.webp",
  "/katrankaari/footer-story/footer-story-11.webp",
] as const;

export function HomeFooterBackdrop() {
  const pathname = usePathname();
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (pathname !== "/") return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    const interval = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % footerSlides.length);
    }, 2000);

    return () => window.clearInterval(interval);
  }, [pathname]);

  if (pathname !== "/") return null;

  return (
    <>
      <div className="h-6 sm:h-8 lg:h-10" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        {footerSlides.map((slide, index) => (
          <Image
            key={slide}
            src={slide}
            alt=""
            fill
            sizes="100vw"
            className={`object-cover transition-opacity duration-700 ease-in-out motion-reduce:transition-none ${
              slide.endsWith("footer-story-05.webp")
                ? "origin-center translate-y-[12%] scale-[1.25] object-top"
                : "object-center"
            } ${
              index === activeSlide ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(205,171,137,0.88)_0%,rgba(181,140,111,0.92)_100%)] backdrop-blur-[1px]" />
      </div>
    </>
  );
}
