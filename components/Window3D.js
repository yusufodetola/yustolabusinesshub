'use client';
import { useEffect } from 'react';

// Starts the 3D cabin window once the page is ready. The plain photo stays if 3D is unavailable.
let started = false;
export default function Window3D() {
  useEffect(() => {
    if (started) return;
    started = true;
    import('./cabin-scene.js').then((m) => m.default()).catch(() => {});
  }, []);
  return null;
}
