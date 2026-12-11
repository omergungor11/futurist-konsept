"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function AnimationRuntime() {
  const pathname = usePathname();

  useEffect(() => {
    const revealTargets = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      revealTargets.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );

    revealTargets.forEach((element) => observer.observe(element));

    const onCardPointerMove = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const card = target.closest<HTMLElement>(".card");
      if (!card) return;
      const bounds = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - bounds.left}px`);
      card.style.setProperty("--my", `${event.clientY - bounds.top}px`);
    };

    document.addEventListener("pointermove", onCardPointerMove, { passive: true });

    return () => {
      observer.disconnect();
      document.removeEventListener("pointermove", onCardPointerMove);
    };
  }, [pathname]);

  return null;
}
