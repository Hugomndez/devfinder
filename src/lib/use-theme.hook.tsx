/* oxlint-disable prefer-await-to-callbacks */

'use client';
import { useSyncExternalStore } from 'react';

const toggle = globalThis.window?.__theme.toggle;
const getSnapshot = globalThis.window?.__theme.getValue;
const getServerSnapshot = () => undefined;

function subscribe(callback: () => void) {
  document.addEventListener('theme:change', callback);
  return () => document.removeEventListener('theme:change', callback);
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return { theme, toggle };
}
