'use client';
import { createElement, useEffect, useRef } from 'react';

/** Animate direct children once per entry or whenever replayKey changes. */
export function StaggerLane({children, step=65, duration=420, distance=16,
  replayKey, once=true, ...props}) {
  const root = useRef(null);
  useEffect(() => {
    const node = root.current;
    const media = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    let running = [];
    function stop() {
      running.forEach(a => a.cancel());
      running = [];
    }
    function play() {
      stop();
      if (media?.matches || !node.animate) return;
      running = Array.from(node.children, (item, i) => item.animate([
        {opacity: 0, translate: '0 ' + distance + 'px'}, {}
      ], {
        duration: Math.max(0,duration), delay: Math.min(900, Math.max(0,i*step)),
        easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards'
      }));
    }
    let observer;
    if (window.IntersectionObserver) {
      observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            play();
            if (once) observer.disconnect();
          } else stop();
        }
      });
      observer.observe(node);
    } else play();
    media?.addEventListener?.('change',stop);
    node.addEventListener('focusin',stop);
    return () => {
      observer?.disconnect();
      media?.removeEventListener?.('change',stop);
      node.removeEventListener('focusin',stop);
      stop();
    };
  }, [step,duration,distance,replayKey,once]);
  return createElement('div',{...props,ref:root},children);
}
