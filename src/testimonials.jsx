import React, { useEffect, useRef, useState } from 'react';

const DURATION = 760;
const mod = (number, count) => (number + count) % count;
const Arrow = ({ next = false }) => <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={next ? 'M5 12h14m-6-6 6 6-6 6' : 'M19 12H5m6-6-6 6 6 6'} /></svg>;
const Playback = ({ playing }) => <svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="currentColor">{playing ? <><rect x="7" y="5" width="3" height="14" rx="1" /><rect x="14" y="5" width="3" height="14" rx="1" /></> : <path d="M8 5.5a1 1 0 0 1 1.5-.86l11 6.5a1 1 0 0 1 0 1.72l-11 6.5a1 1 0 0 1-1.5-.86z" />}</svg>;

export default function TestimonialScroller({ testimonials, toneForCompany }) {
  const items = testimonials.filter(Boolean);
  const count = items.length;
  const [active, setActive] = useState(0);
  const [motion, setMotion] = useState(null);
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(() => !document.hidden);
  const region = useRef(null);
  const deck = useRef(null);
  const activeRef = useRef(0);
  const motionTimer = useRef(null);
  const generation = useRef(0);
  const pointer = useRef(null);
  const selectors = useRef([]);
  const canRotate = playing && !reduced && inView && pageVisible && !hovered && !focused && !dragging && !motion;

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotion = () => {
      setReduced(media.matches);
      if (media.matches) { setPlaying(false); clearTimeout(motionTimer.current); setMotion(null); }
    };
    const onVisibility = () => setPageVisible(!document.hidden);
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0 });
    observer.observe(region.current);
    media.addEventListener('change', onMotion);
    document.addEventListener('visibilitychange', onVisibility);
    return () => { clearTimeout(motionTimer.current); observer.disconnect(); media.removeEventListener('change', onMotion); document.removeEventListener('visibilitychange', onVisibility); };
  }, []);

  const goTo = (next, direction = 1, start = { x: 0, rotate: 0 }) => {
    next = mod(next, count);
    const previous = activeRef.current;
    if (next === previous) return;
    clearTimeout(motionTimer.current);
    const token = ++generation.current;
    activeRef.current = next;
    setActive(next);
    if (reduced) { setMotion(null); return; }
    setMotion({ index: direction > 0 ? previous : next, kind: direction > 0 ? 'out' : 'in', token, ...start });
    motionTimer.current = setTimeout(() => { if (generation.current === token) setMotion(null); }, DURATION);
  };
  const step = direction => goTo(activeRef.current + direction, direction);
  const select = index => {
    const forward = mod(index - activeRef.current, count);
    const backward = mod(activeRef.current - index, count);
    goTo(index, forward <= backward ? 1 : -1);
  };

  const clearDrag = () => {
    pointer.current = null;
    setDragging(false);
    deck.current?.classList.remove('is-dragging');
    deck.current?.style.removeProperty('--drag-x');
    deck.current?.style.removeProperty('--drag-rotate');
  };
  const onPointerDown = event => {
    if (!event.isPrimary || event.button !== 0 || event.target.closest('button, a')) return;
    if (!event.target.closest('.testimonial-deck-item[data-position="0"]')) return;
    pointer.current = { id: event.pointerId, x: event.clientX, y: event.clientY, lastX: event.clientX, time: performance.now(), velocity: 0, dragging: false };
  };
  const onPointerMove = event => {
    const state = pointer.current;
    if (!state || state.id !== event.pointerId) return;
    const dx = event.clientX - state.x;
    const dy = event.clientY - state.y;
    if (!state.dragging) {
      if (Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) { clearDrag(); return; }
      if (Math.abs(dx) <= 8) return;
      state.dragging = true;
      setDragging(true);
      deck.current.classList.add('is-dragging');
      region.current.setPointerCapture(event.pointerId);
      window.getSelection()?.removeAllRanges();
    }
    event.preventDefault();
    const now = performance.now();
    state.velocity = (event.clientX - state.lastX) / Math.max(1, now - state.time);
    state.lastX = event.clientX;
    state.time = now;
    deck.current.style.setProperty('--drag-x', `${dx}px`);
    deck.current.style.setProperty('--drag-rotate', `${Math.max(-10, Math.min(10, dx / 24))}deg`);
  };
  const onPointerUp = event => {
    const state = pointer.current;
    if (!state || state.id !== event.pointerId) return;
    const dx = event.clientX - state.x;
    const quick = performance.now() - state.time < 100;
    const advance = state.dragging && (Math.abs(dx) >= Math.min(110, deck.current.clientWidth * .18) || (quick && Math.abs(state.velocity) > .35));
    if (advance) goTo(activeRef.current + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1, { x: dx, rotate: Math.max(-10, Math.min(10, dx / 24)) });
    clearDrag();
    if (region.current.hasPointerCapture(event.pointerId)) region.current.releasePointerCapture(event.pointerId);
  };
  const cancelDrag = () => { if (pointer.current) clearDrag(); };
  const onKeyDown = event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.target.closest('[role="tablist"]')) return;
    if (event.key === 'ArrowLeft') { event.preventDefault(); step(-1); }
    else if (event.key === 'ArrowRight') { event.preventDefault(); step(1); }
    else if (event.key === 'Home') { event.preventDefault(); select(0); }
    else if (event.key === 'End') { event.preventDefault(); select(count - 1); }
  };
  const onSelectorKeyDown = (event, index) => {
    let next;
    if (event.key === 'ArrowRight') next = mod(index + 1, count);
    else if (event.key === 'ArrowLeft') next = mod(index - 1, count);
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = count - 1;
    else return;
    event.preventDefault(); event.stopPropagation();
    select(next); selectors.current[next]?.focus();
  };

  return (
    <div ref={region} className="testimonial-carousel" role="region" aria-label="Testimonials" aria-roledescription="carousel" data-active={active} data-autoplay={canRotate ? 'running' : 'paused'}
      onKeyDown={onKeyDown}
      onFocusCapture={event => setFocused(event.target.matches(':focus-visible'))}
      onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
      onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={cancelDrag} onLostPointerCapture={cancelDrag} onDragStart={event => event.preventDefault()}>
      <p className="sr-only" aria-live={canRotate ? 'off' : 'polite'} aria-atomic="true">{items[active].name}, testimonial {active + 1} of {count}.</p>
      <div className="testimonial-deck-shell">
        <div className="testimonial-deck" ref={deck} onPointerEnter={event => { if (event.pointerType === 'mouse') setHovered(true); }} onPointerLeave={event => { if (event.pointerType === 'mouse') setHovered(false); }}>
          {items.map((t, index) => {
            const position = mod(index - active, count);
            const animating = motion?.index === index;
            return (
              <div key={t.name} id={`testimonial-panel-${index}`} className={`testimonial-deck-item${animating ? ` is-flinging-${motion.kind}` : ''}`} data-position={position} role="tabpanel" aria-labelledby={`testimonial-selector-${index}`} aria-hidden={position !== 0} tabIndex={position === 0 ? 0 : -1} style={{ '--fling-start-x': `${animating ? motion.x : 0}px`, '--fling-start-rotate': `${animating ? motion.rotate : 0}deg` }}>
                <figure className={`quote-card card m-0 p-6 md:p-8 ${toneForCompany(t.company)}`}>
                  <span className="inline-flex items-center rounded-full px-3 py-1 text-[13px] font-semibold" style={{ background: 'var(--tone-soft)', color: 'var(--tone-ink)' }}>{t.company}</span>
                  <blockquote className="mt-5 space-y-4">{t.quote.map((paragraph, p) => <p key={p} className="text-[17px] text-body-strong leading-relaxed">{paragraph}</p>)}</blockquote>
                  <figcaption className="testimonial-attribution mt-7 pt-6 border-t border-rule flex items-center gap-4">
                    <div className="w-12 h-12 shrink-0 overflow-hidden rounded-full bg-sunk"><img src={t.photo} alt={t.name} width="400" height="400" loading="lazy" decoding="async" className="quote-avatar w-full h-full object-cover" /></div>
                    <div className="min-w-0"><div className="font-semibold tracking-tight leading-tight">{t.name}</div><div className="text-sm text-muted mt-0.5">{t.role}, {t.company}</div></div>
                  </figcaption>
                </figure>
              </div>
            );
          })}
          <nav className="testimonial-navigation" aria-label="Testimonial navigation">
            <span className="testimonial-counter">{String(active + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}</span>
            <button type="button" className="testimonial-control" aria-label="Previous testimonial" onClick={() => step(-1)}><Arrow /></button>
            <button type="button" className="testimonial-control" aria-label="Next testimonial" onClick={() => step(1)}><Arrow next /></button>
          </nav>
        </div>
      </div>
      <div className="testimonial-selectors">
        <div className="testimonial-tabs" role="tablist" aria-label="Choose a testimonial">
          {items.map((t, index) => <button key={t.name} ref={element => { selectors.current[index] = element; }} id={`testimonial-selector-${index}`} type="button" role="tab" className={`testimonial-selector${index === active ? ' is-active' : ''}`} aria-label={`${t.name}, ${t.company}`} aria-selected={index === active} aria-controls={`testimonial-panel-${index}`} tabIndex={index === active ? 0 : -1} onClick={() => select(index)} onKeyDown={event => onSelectorKeyDown(event, index)}>
            <img src={t.photo} width="28" height="28" alt="" loading="lazy" decoding="async" /><span className="testimonial-selector-name">{t.name}</span>
            {index === active && <span key={active} className="testimonial-progress" aria-hidden="true" style={{ animationPlayState: canRotate ? 'running' : 'paused' }} onAnimationEnd={event => { if (event.target === event.currentTarget && canRotate) step(1); }} />}
          </button>)}
        </div>
        <button type="button" className="testimonial-control testimonial-playback" aria-label={playing ? 'Pause automatic testimonial rotation' : 'Play automatic testimonial rotation'} title={reduced ? 'Automatic rotation is off for reduced motion' : playing ? 'Pause automatic rotation' : 'Play automatic rotation'} aria-pressed={playing} disabled={reduced} onClick={() => { const next = !playing; setPlaying(next); if (next) setFocused(false); }}><Playback playing={playing} /></button>
      </div>
    </div>
  );
}
