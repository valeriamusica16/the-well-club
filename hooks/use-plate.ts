"use client";

import { useSyncExternalStore } from "react";

import { PLATE_GROUPS } from "@/lib/catalog";
import { decodeSelection, defaultSelection, encodeSelection, type Selection } from "@/lib/nutrition";

export const PLATE_DEFAULT: Selection = defaultSelection(PLATE_GROUPS);

let current: Selection | null = null;
const listeners = new Set<() => void>();

function readHash() {
  const match = window.location.hash.match(/plato=([^&]+)/);
  return match ? decodeSelection(PLATE_GROUPS, decodeURIComponent(match[1])) : null;
}

function snapshot() {
  if (current === null) current = readHash() ?? PLATE_DEFAULT;
  return current;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function usePlateSelection() {
  return useSyncExternalStore(subscribe, snapshot, () => PLATE_DEFAULT);
}

export function setPlateSelection(next: Selection) {
  current = next;
  listeners.forEach((listener) => listener());
}

export function updatePlateGroup(groupId: string, ids: string[]) {
  setPlateSelection({ ...snapshot(), [groupId]: ids });
}

export function plateShareUrl(origin: string, selection: Selection) {
  return `${origin}/arma-tu-plato#plato=${encodeSelection(PLATE_GROUPS, selection)}`;
}
