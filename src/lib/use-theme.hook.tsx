'use client';
import { useSyncExternalStore } from 'react';

const toggle = globalThis.window?.__theme.toggle;
const getSnapshot = globalThis.window?.__theme.getValue;
const getServerSnapshot = () => undefined;

// oxlint-disable-next-line prefer-await-to-callbacks
function subscribe(callback: () => void) {
  document.addEventListener('theme:change', callback);
  return () => document.removeEventListener('theme:change', callback);
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return { theme, toggle };
}
