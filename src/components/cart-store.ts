"use client";

import { useMemo, useSyncExternalStore } from "react";
import { courses } from "@/lib/catalog";

const storageKey = "si-tutor:cart";
const changeEvent = "si-tutor:cart-change";
const maxItems = 20;
const empty = "[]";

// The drawer's open state lives outside React so any button on the site can open it.
let drawerOpen = false;
const drawerListeners = new Set<() => void>();
const setDrawer = (open: boolean) => {
  drawerOpen = open;
  drawerListeners.forEach((listener) => listener());
};
export const openCart = () => setDrawer(true);
export const closeCart = () => setDrawer(false);
export function useCartOpen() {
  return useSyncExternalStore(
    (listener) => { drawerListeners.add(listener); return () => { drawerListeners.delete(listener); }; },
    () => drawerOpen,
    () => false,
  );
}

function read() {
  try {
    return localStorage.getItem(storageKey) ?? empty;
  } catch {
    return empty;
  }
}

function write(slugs: string[]) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(slugs));
  } catch {
    // Storage can be unavailable (private mode); the cart then simply does not persist.
  }
  window.dispatchEvent(new Event(changeEvent));
}

function parse(snapshot: string): string[] {
  try {
    const value: unknown = JSON.parse(snapshot);
    if (Array.isArray(value)) return value.filter((slug): slug is string => typeof slug === "string" && courses.some((course) => course.slug === slug));
  } catch {
    // Ignore unreadable data.
  }
  return [];
}

function subscribe(listener: () => void) {
  window.addEventListener("storage", listener);
  window.addEventListener(changeEvent, listener);
  return () => {
    window.removeEventListener("storage", listener);
    window.removeEventListener(changeEvent, listener);
  };
}

export function useCart() {
  const snapshot = useSyncExternalStore(subscribe, read, () => empty);
  return useMemo(() => {
    const slugs = parse(snapshot);
    const items = slugs.map((slug) => courses.find((course) => course.slug === slug)!);
    const total = items.reduce((sum, course) => sum + course.price, 0);
    return {
      items,
      count: items.length,
      total,
      has: (slug: string) => slugs.includes(slug),
      add: (slug: string) => { if (!slugs.includes(slug) && slugs.length < maxItems) write([...slugs, slug]); },
      remove: (slug: string) => write(slugs.filter((item) => item !== slug)),
      clear: () => write([]),
    };
  }, [snapshot]);
}
