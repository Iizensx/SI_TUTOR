"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/* Pages that already run their own scroll animation, or have no public page layout. */
const skip = ["/", "/about", "/login", "/signup", "/admin"];

/**
 * Site-wide scroll animation: sections that start below the fold fade and rise into place as they scroll into view,
 * the same feel as the home page. Anything already visible on load is left alone, so there is no flash.
 */
export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (skip.some((path) => pathname === path || (path !== "/" && pathname.startsWith(`${path}/`)))) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const hidden: HTMLElement[] = [];
    let observer: IntersectionObserver | undefined;

    const timer = window.setTimeout(() => {
      const main = document.querySelector("main");
      if (!main) return;

      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("reveal-in");
          observer?.unobserve(entry.target);
        }
      }, { threshold: 0, rootMargin: "0px 0px -8% 0px" });

      const candidates = new Set<HTMLElement>();
      for (const child of Array.from(main.children) as HTMLElement[]) {
        candidates.add(child);
        // Cards and rows inside a section reveal one after another.
        for (const inner of Array.from(child.children) as HTMLElement[]) candidates.add(inner);
      }

      const taken = new Set<HTMLElement>();
      let index = 0;
      for (const element of candidates) {
        if (element.tagName === "SCRIPT" || element.tagName === "STYLE") continue;
        // Skip anything a parent already reveals, anything framer-motion animates, and fixed or sticky layers.
        if ([...taken].some((parent) => parent.contains(element))) continue;
        const style = getComputedStyle(element);
        if (style.position === "fixed" || style.position === "sticky" || element.style.opacity !== "" || element.style.transform !== "") continue;
        const rect = element.getBoundingClientRect();
        if (rect.height < 24 || rect.top < window.innerHeight * 0.92) continue;

        element.classList.add("reveal-hidden");
        element.style.setProperty("--reveal-delay", `${Math.min(index % 4, 3) * 70}ms`);
        hidden.push(element);
        taken.add(element);
        observer.observe(element);
        index += 1;
      }
    }, 350);

    return () => {
      window.clearTimeout(timer);
      observer?.disconnect();
      for (const element of hidden) element.classList.remove("reveal-hidden", "reveal-in");
    };
  }, [pathname]);

  return null;
}
