import React, { useEffect, useRef } from 'react';

// Match the reference's 700ms ease-out, keeping every card's resting design.
const ease = progress => {
  let low = 0, high = 1, t = progress;
  for (let i = 0; i < 10; i++) {
    const x = 3 * .2 * t * (1 - t) ** 2 + 3 * .2 * t ** 2 * (1 - t) + t ** 3;
    if (x < progress) low = t;
    else high = t;
    t = (low + high) / 2;
  }
  return 3 * .8 * t * (1 - t) ** 2 + 3 * t ** 2 * (1 - t) + t ** 3;
};

export default function TestimonialScroller({ testimonials, toneForCompany }) {
  const viewport = useRef(null);
  const frame = useRef(null);
  const target = useRef(null);
  const pointer = useRef(null);
  const items = testimonials.filter(Boolean);

  const stop = (resetSnap = true) => {
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = null;
    target.current = null;
    if (resetSnap) viewport.current?.classList.remove('is-settling');
  };

  const stops = () => {
    const element = viewport.current;
    if (!element) return [0];
    const limit = Math.max(0, element.scrollWidth - element.clientWidth);
    const positions = [...element.querySelectorAll('.testimonial-slide')]
      .map(slide => Math.min(limit, slide.offsetLeft));
    return [...new Set([0, ...positions, limit])].sort((a, b) => a - b);
  };

  const nearest = (positions, left) => positions.reduce((best, point, i) =>
    Math.abs(point - left) < Math.abs(positions[best] - left) ? i : best, 0);

  const settle = left => {
    const element = viewport.current;
    if (!element) return;
    stop(false);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      element.scrollLeft = left;
      element.classList.remove('is-settling');
      return;
    }
    const from = element.scrollLeft;
    if (Math.abs(from - left) < 1) { element.classList.remove('is-settling'); return; }
    target.current = left;
    element.classList.add('is-settling');
    const start = performance.now();
    const tick = now => {
      const progress = Math.min(1, (now - start) / 700);
      element.scrollLeft = from + (left - from) * ease(progress);
      if (progress < 1) frame.current = requestAnimationFrame(tick);
      else {
        element.scrollLeft = left;
        frame.current = null;
        target.current = null;
        element.classList.remove('is-settling');
      }
    };
    frame.current = requestAnimationFrame(tick);
  };

  useEffect(() => {
    const element = viewport.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotionChange = () => {
      if (motion.matches && target.current !== null) {
        const destination = target.current;
        stop();
        element.scrollLeft = destination;
      }
    };
    const resize = new ResizeObserver(() => {
      stop();
      element.classList.remove('is-dragging');
      pointer.current = null;
    });
    resize.observe(element);
    motion.addEventListener('change', onMotionChange);
    return () => { stop(); resize.disconnect(); motion.removeEventListener('change', onMotionChange); };
  }, []);

  const onPointerDown = event => {
    // Touch keeps the browser's native horizontal inertia and vertical scrolling.
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    stop();
    pointer.current = {
      id: event.pointerId, x: event.clientX, y: event.clientY,
      left: viewport.current.scrollLeft, lastX: event.clientX,
      time: performance.now(), velocity: 0, dragging: false
    };
  };

  const onPointerMove = event => {
    const state = pointer.current;
    if (!state || state.id !== event.pointerId) return;
    const dx = event.clientX - state.x;
    const dy = event.clientY - state.y;
    if (!state.dragging) {
      if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 12) { pointer.current = null; return; }
      if (Math.abs(dx) <= 8) return;
      state.dragging = true;
      viewport.current.classList.add('is-dragging');
      viewport.current.setPointerCapture(event.pointerId);
      window.getSelection()?.removeAllRanges();
    }
    event.preventDefault();
    const now = performance.now();
    state.velocity = (event.clientX - state.lastX) / Math.max(1, now - state.time);
    state.lastX = event.clientX;
    state.time = now;
    viewport.current.scrollLeft = state.left - dx;
  };

  const onPointerEnd = event => {
    const state = pointer.current;
    if (!state || state.id !== event.pointerId) return;
    pointer.current = null;
    const element = viewport.current;
    if (!state.dragging) return;
    const positions = stops();
    const start = nearest(positions, state.left);
    const dx = event.clientX - state.x;
    const cardWidth = element.querySelector('.testimonial-slide').clientWidth;
    const threshold = Math.min(110, cardWidth * .18);
    const releasedQuickly = performance.now() - state.time < 100;
    const advanced = Math.abs(dx) >= threshold || (releasedQuickly && Math.abs(state.velocity) > .35);
    let next = nearest(positions, element.scrollLeft);
    if (!advanced) next = start;
    else if (next === start) next = Math.max(0, Math.min(positions.length - 1, start + (dx < 0 ? 1 : -1)));
    if (element.hasPointerCapture(event.pointerId)) element.releasePointerCapture(event.pointerId);
    settle(positions[next]);
    element.classList.remove('is-dragging');
  };

  const onKeyDown = event => {
    const positions = stops();
    const current = nearest(positions, target.current ?? viewport.current.scrollLeft);
    let next;
    if (event.key === 'ArrowRight') next = Math.min(positions.length - 1, current + 1);
    else if (event.key === 'ArrowLeft') next = Math.max(0, current - 1);
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = positions.length - 1;
    else return;
    event.preventDefault();
    settle(positions[next]);
  };

  const cancelDrag = () => {
    if (!pointer.current) return;
    pointer.current = null;
    viewport.current?.classList.remove('is-dragging');
    stop();
  };

  return (
    <>
      <p id="testimonial-scroll-help" className="sr-only">Swipe or drag to browse testimonials. When focused, use the Left and Right arrow keys, Home or End.</p>
      <div
        ref={viewport}
        className="testimonial-scroller"
        role="region"
        aria-roledescription="carousel"
        aria-label="Testimonials"
        aria-describedby="testimonial-scroll-help"
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={cancelDrag}
        onLostPointerCapture={cancelDrag}
        onDragStart={event => event.preventDefault()}
        onWheel={stop}
        onTouchStart={stop}
        onKeyDown={onKeyDown}
      >
        <div className="testimonial-track" role="list">
          {items.map((t, i) => (
            <div className="testimonial-slide" role="listitem" key={t.name} style={{ '--testimonial-order': [0, 2, 1, 3][i] ?? i }}>
              <figure className={`quote-card card m-0 mb-5 p-6 md:p-8 ${toneForCompany(t.company)}`}>
                <span className="inline-flex items-center rounded-full px-3 py-1 text-[13px] font-semibold" style={{ background: 'var(--tone-soft)', color: 'var(--tone-ink)' }}>
                  {t.company}
                </span>
                <blockquote className="mt-5 space-y-4">
                  {t.quote.map((paragraph, p) => <p key={p} className="text-[17px] text-body-strong leading-relaxed">{paragraph}</p>)}
                </blockquote>
                <figcaption className="mt-7 pt-6 border-t border-rule flex items-center gap-4">
                  <div className="w-12 h-12 shrink-0 overflow-hidden rounded-full bg-sunk">
                    <img src={t.photo} alt={t.name} width="400" height="400" loading="lazy" decoding="async" className="quote-avatar w-full h-full object-cover" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-semibold tracking-tight leading-tight">{t.name}</div>
                    <div className="text-sm text-muted mt-0.5">{t.role}, {t.company}</div>
                  </div>
                </figcaption>
              </figure>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
