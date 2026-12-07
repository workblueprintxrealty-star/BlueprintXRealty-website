"use client";

import { useSyncExternalStore } from "react";

/**
 * Shortlisted project slugs, kept in localStorage so they survive reloads.
 * Components read it through useShortlist(); changes notify every subscriber
 * (and other tabs, via the storage event).
 */
const KEY = "bx-shortlist";
const EVENT = "bx-shortlist-change";
export const SHORTLIST_MAX = 4;

let cache: string[] | null = null;
const EMPTY: string[] = [];

function read(): string[] {
  if (cache) return cache;
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    cache = Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
  } catch {
    cache = [];
  }
  return cache;
}

function write(next: string[]) {
  cache = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(cb: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null;
      cb();
    }
  };
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", onStorage);
  };
}

export function useShortlist() {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

export function toggleShortlist(slug: string): "added" | "removed" | "full" {
  const list = read();
  if (list.includes(slug)) {
    write(list.filter((s) => s !== slug));
    return "removed";
  }
  if (list.length >= SHORTLIST_MAX) return "full";
  write([...list, slug]);
  return "added";
}

export function removeFromShortlist(slug: string) {
  write(read().filter((s) => s !== slug));
}

export function clearShortlist() {
  write([]);
}
