'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';

const SmoothCursor = dynamic(
  () => import('@/components/ui/smooth-cursor').then((m) => m.SmoothCursor),
  { ssr: false }
);

const Particles = dynamic(() => import('@/components/ui/particles').then((m) => m.Particles), {
  ssr: false,
});

const FloatingActions = dynamic(() => import('@/components/shared/FloatingActions'), {
  ssr: false,
});

/**
 * Defers non-critical ambient UI (custom cursor, canvas particles, floating chat)
 * until after initial hydration/idle, and skips desktop-only cursor/particles on touch devices.
 */
export function AmbientEffects() {
  const [enableDesktopEffects, setEnableDesktopEffects] = useState(false);
  const [showFloatingActions, setShowFloatingActions] = useState(false);

  useEffect(() => {
    const isDesktopPointer = window.matchMedia(
      '(any-hover: hover) and (any-pointer: fine)'
    ).matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const schedule = (cb: () => void) => {
      if ('requestIdleCallback' in window) {
        const id = window.requestIdleCallback(cb, { timeout: 1200 });
        return () => window.cancelIdleCallback(id);
      }
      const id = setTimeout(cb, 200);
      return () => clearTimeout(id);
    };

    const cancelIdle = schedule(() => {
      setShowFloatingActions(true);
      if (isDesktopPointer && !prefersReducedMotion) {
        setEnableDesktopEffects(true);
      }
    });

    return cancelIdle;
  }, []);

  return (
    <>
      {enableDesktopEffects && (
        <div className="print:hidden">
          <SmoothCursor />
          <Particles
            className="fixed inset-0 -z-10"
            quantity={55}
            ease={80}
            color="#ffffffff"
            refresh
          />
        </div>
      )}
      {showFloatingActions && <FloatingActions />}
    </>
  );
}
