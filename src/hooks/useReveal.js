import { useEffect } from 'react';

// Adds .is-visible to every .reveal node once it reaches the viewport.
// The IntersectionObserver is paired with a scroll sweep so a fast scroll
// can never skip past an element and leave it hidden.
export default function useReveal() {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll('.reveal'));
    if (!nodes.length) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof IntersectionObserver === 'undefined') {
      nodes.forEach((node) => node.classList.add('is-visible'));
      return undefined;
    }

    const pending = new Set(nodes);
    let frame = 0;
    let observer;

    const stop = () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      observer?.disconnect();
    };

    const mark = (node) => {
      if (!pending.delete(node)) return;
      node.classList.add('is-visible');
      observer?.unobserve(node);
      if (!pending.size) stop();
    };

    const sweep = () => {
      frame = 0;
      const line = window.innerHeight * 0.94;
      pending.forEach((node) => {
        if (node.getBoundingClientRect().top < line) mark(node);
      });
    };

    function schedule() {
      if (frame) return;
      frame = requestAnimationFrame(sweep);
    }

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) mark(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );

    nodes.forEach((node) => observer.observe(node));
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    sweep();

    return () => {
      stop();
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
}
