import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
        import { createRoot } from 'react-dom/client';

        // --- Components ---

        // ============================================================
        // ICONS — Phosphor (phosphoricons.com), MIT licensed.
        //
        // Inlined from @phosphor-icons/core rather than imported from a CDN:
        // sixteen icons are a couple of KB, and this removes an entire
        // blocking module request from first render. The props match what the
        // call sites already used (size, className), so nothing else changes.
        // ============================================================
        const PhIcon = ({ size = 24, className = '', children, ...rest }) => (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 256 256"
                width={size}
                height={size}
                fill="currentColor"
                className={className}
                aria-hidden="true"
                focusable="false"
                {...rest}
            >
                {children}
            </svg>
        );

        const ArrowUpRight = (props) => <PhIcon {...props}><path d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"/></PhIcon>;
        const ArrowDownRight = (props) => <PhIcon {...props}><path d="M200,88V192a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h84.69L58.34,69.66A8,8,0,0,1,69.66,58.34L184,172.69V88a8,8,0,0,1,16,0Z"/></PhIcon>;
        const ArrowRight = (props) => <PhIcon {...props}><path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/></PhIcon>;
        const ArrowLeft = (props) => <PhIcon {...props}><path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"/></PhIcon>;
        const ArrowsLeftRight = (props) => <PhIcon {...props}><path d="M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z"/></PhIcon>;
        const List = (props) => <PhIcon {...props}><path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></PhIcon>;
        const X = (props) => <PhIcon {...props}><path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"/></PhIcon>;
        const Globe = (props) => <PhIcon {...props}><path d="M128,24h0A104,104,0,1,0,232,128,104.12,104.12,0,0,0,128,24Zm88,104a87.61,87.61,0,0,1-3.33,24H174.16a157.44,157.44,0,0,0,0-48h38.51A87.61,87.61,0,0,1,216,128ZM102,168H154a115.11,115.11,0,0,1-26,45A115.27,115.27,0,0,1,102,168Zm-3.9-16a140.84,140.84,0,0,1,0-48h59.88a140.84,140.84,0,0,1,0,48ZM40,128a87.61,87.61,0,0,1,3.33-24H81.84a157.44,157.44,0,0,0,0,48H43.33A87.61,87.61,0,0,1,40,128ZM154,88H102a115.11,115.11,0,0,1,26-45A115.27,115.27,0,0,1,154,88Zm52.33,0H170.71a135.28,135.28,0,0,0-22.3-45.6A88.29,88.29,0,0,1,206.37,88ZM107.59,42.4A135.28,135.28,0,0,0,85.29,88H49.63A88.29,88.29,0,0,1,107.59,42.4ZM49.63,168H85.29a135.28,135.28,0,0,0,22.3,45.6A88.29,88.29,0,0,1,49.63,168Zm98.78,45.6a135.28,135.28,0,0,0,22.3-45.6h35.66A88.29,88.29,0,0,1,148.41,213.6Z"/></PhIcon>;
        const DownloadSimple = (props) => <PhIcon {...props}><path d="M224,144v64a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V144a8,8,0,0,1,16,0v56H208V144a8,8,0,0,1,16,0Zm-101.66,5.66a8,8,0,0,0,11.32,0l40-40a8,8,0,0,0-11.32-11.32L136,124.69V32a8,8,0,0,0-16,0v92.69L93.66,98.34a8,8,0,0,0-11.32,11.32Z"/></PhIcon>;
        const Sun = (props) => <PhIcon {...props}><path d="M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm72,88a64,64,0,1,1-64-64A64.07,64.07,0,0,1,192,128Zm-16,0a48,48,0,1,0-48,48A48.05,48.05,0,0,0,176,128ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z"/></PhIcon>;
        const Moon = (props) => <PhIcon {...props}><path d="M233.54,142.23a8,8,0,0,0-8-2,88.08,88.08,0,0,1-109.8-109.8,8,8,0,0,0-10-10,104.84,104.84,0,0,0-52.91,37A104,104,0,0,0,136,224a103.09,103.09,0,0,0,62.52-20.88,104.84,104.84,0,0,0,37-52.91A8,8,0,0,0,233.54,142.23ZM188.9,190.34A88,88,0,0,1,65.66,67.11a89,89,0,0,1,31.4-26A106,106,0,0,0,96,56,104.11,104.11,0,0,0,200,160a106,106,0,0,0,14.92-1.06A89,89,0,0,1,188.9,190.34Z"/></PhIcon>;
        const Monitor = (props) => <PhIcon {...props}><path d="M208,40H48A24,24,0,0,0,24,64V176a24,24,0,0,0,24,24H208a24,24,0,0,0,24-24V64A24,24,0,0,0,208,40Zm8,136a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V64a8,8,0,0,1,8-8H208a8,8,0,0,1,8,8Zm-48,48a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,224Z"/></PhIcon>;
        const Play = (props) => <PhIcon {...props}><path d="M240,128a15.74,15.74,0,0,1-7.6,13.51L88.32,229.65a16,16,0,0,1-16.2.3A15.86,15.86,0,0,1,64,216.13V39.87a15.86,15.86,0,0,1,8.12-13.82,16,16,0,0,1,16.2.3L232.4,114.49A15.74,15.74,0,0,1,240,128Z"/></PhIcon>;
        const Pause = (props) => <PhIcon {...props}><path d="M216,48V208a16,16,0,0,1-16,16H160a16,16,0,0,1-16-16V48a16,16,0,0,1,16-16h40A16,16,0,0,1,216,48ZM96,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16V48A16,16,0,0,0,96,32Z"/></PhIcon>;
        const LinkedinLogo = (props) => <PhIcon {...props}><path d="M216,24H40A16,16,0,0,0,24,40V216a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V40A16,16,0,0,0,216,24ZM96,176a8,8,0,0,1-16,0V112a8,8,0,0,1,16,0ZM88,96a12,12,0,1,1,12-12A12,12,0,0,1,88,96Zm96,80a8,8,0,0,1-16,0V140a20,20,0,0,0-40,0v36a8,8,0,0,1-16,0V112a8,8,0,0,1,15.79-1.78A36,36,0,0,1,184,140Z"/></PhIcon>;
        const XLogo = (props) => <PhIcon {...props}><path d="M215,219.85a8,8,0,0,1-7,4.15H160a8,8,0,0,1-6.75-3.71l-40.49-63.63L53.92,221.38a8,8,0,0,1-11.84-10.76l61.77-68L41.25,44.3A8,8,0,0,1,48,32H96a8,8,0,0,1,6.75,3.71l40.49,63.63,58.84-64.72a8,8,0,0,1,11.84,10.76l-61.77,67.95,62.6,98.38A8,8,0,0,1,215,219.85Z"/></PhIcon>;
        const BehanceLogo = (props) => <PhIcon {...props}><path d="M92,120H64V96H92a12,12,0,0,1,0,24Zm4,16H64v32H96a16,16,0,0,0,0-32Zm80-16a24,24,0,0,0-22.62,16h45.24A24,24,0,0,0,176,120Zm64-64V200a16,16,0,0,1-16,16H32a16,16,0,0,1-16-16V56A16,16,0,0,1,32,40H224A16,16,0,0,1,240,56ZM144,88a8,8,0,0,0,8,8h48a8,8,0,0,0,0-16H152A8,8,0,0,0,144,88Zm-16,64a32,32,0,0,0-14.13-26.53A28,28,0,0,0,92,80H56a8,8,0,0,0-8,8v88a8,8,0,0,0,8,8H96A32,32,0,0,0,128,152Zm88-8a40,40,0,1,0-13.54,30,8,8,0,0,0-10.59-12,24,24,0,0,1-38.49-10H208A8,8,0,0,0,216,144Z"/></PhIcon>;
        const DribbbleLogo = (props) => <PhIcon {...props}><path d="M93.27,36.86a4,4,0,0,1,.82-7.19,103.94,103.94,0,0,1,88.66,9.95,4,4,0,0,1,1,5.87,153.32,153.32,0,0,1-41.89,37A169.43,169.43,0,0,0,93.27,36.86ZM127.58,90a153,153,0,0,0-56-46.91,3.94,3.94,0,0,0-4,.33,104.41,104.41,0,0,0-38.34,52,4,4,0,0,0,3,5.16A152.34,152.34,0,0,0,64,104,151,151,0,0,0,127.58,90Zm103.8,26.69A103.81,103.81,0,0,0,202.19,55.2a4,4,0,0,0-6,.34,169.15,169.15,0,0,1-45.69,40.4,167.73,167.73,0,0,1,13.55,29.9A167.64,167.64,0,0,1,208,120,169.35,169.35,0,0,1,227,121.07,4,4,0,0,0,231.38,116.72Zm-62.91,24.5a167.7,167.7,0,0,1,4.45,38.47,168,168,0,0,1-4.11,36.85A4,4,0,0,0,174.5,221a104.25,104.25,0,0,0,56.57-79.25,4,4,0,0,0-3.49-4.49,152.44,152.44,0,0,0-59.11,4Zm-19.64-10.45a151.76,151.76,0,0,0-12.39-27.21A167,167,0,0,1,64,120a168.4,168.4,0,0,1-34.88-3.65,4,4,0,0,0-4.81,3.56q-.31,4-.32,8.09a103.72,103.72,0,0,0,33,75.91,4,4,0,0,0,6.15-.92A169,169,0,0,1,148.83,130.77ZM75.69,213.25a4,4,0,0,0,1.52,5.48,103.88,103.88,0,0,0,68.85,11.69,3.93,3.93,0,0,0,3.06-2.65,152.6,152.6,0,0,0,7.8-48.08,151.3,151.3,0,0,0-3.74-33.46A152.94,152.94,0,0,0,75.69,213.25Z"/></PhIcon>;
        const TiktokLogo = (props) => <PhIcon {...props}><path d="M232,80v40a8,8,0,0,1-8,8,103.25,103.25,0,0,1-48-11.71V156a76,76,0,0,1-152,0c0-36.9,26.91-69.52,62.6-75.88A8,8,0,0,1,96,88v42.69a8,8,0,0,1-4.57,7.23A20,20,0,1,0,120,156V24a8,8,0,0,1,8-8h40a8,8,0,0,1,8,8,48.05,48.05,0,0,0,48,48A8,8,0,0,1,232,80Z" /></PhIcon>;
        const TelegramLogo = (props) => <PhIcon {...props}><path d="M228.88,26.19a9,9,0,0,0-9.16-1.57L17.06,103.93a14.22,14.22,0,0,0,2.43,27.21L72,141.45V200a15.92,15.92,0,0,0,10,14.83,15.91,15.91,0,0,0,17.51-3.73l25.32-26.26L165,220a15.88,15.88,0,0,0,10.51,4,16.3,16.3,0,0,0,5-.79,15.85,15.85,0,0,0,10.67-11.63L231.77,35A9,9,0,0,0,228.88,26.19ZM175.53,208,92.85,135.5l119-85.29Z"/></PhIcon>;

        // Line glyphs added with the soft-card redesign. Drawn on a 24 grid
        // with a stroke, so they sit inside coloured tiles at any size.
        const LineIcon = ({ size = 18, className = '', strokeWidth = 1.9, children }) => (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} fill="none"
                stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round"
                className={className} aria-hidden="true" focusable="false">{children}</svg>
        );
        const CheckCircle = ({ size = 24, className = '' }) => (
            <LineIcon size={size} className={className} strokeWidth={1.6}><circle cx="12" cy="12" r="10.25" /><path d="M7.6 12.4l3 3 5.8-6.4" /></LineIcon>
        );
        const PenNib = (p) => <LineIcon {...p}><path d="M12 19l7-7 3 3-7 7-3-3z" /><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" /><path d="M2 2l7.6 7.6" /><circle cx="11" cy="11" r="2" /></LineIcon>;
        const CodeGlyph = (p) => <LineIcon {...p} strokeWidth={2.4}><path d="M8.5 7L3.5 12l5 5" /><path d="M15.5 7l5 5-5 5" /></LineIcon>;
        const Lightning = (p) => <LineIcon {...p}><path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" fill="currentColor" /></LineIcon>;
        const Sparkle = (p) => <LineIcon {...p}><path d="M12 2.5l2.2 6.3 6.3 2.2-6.3 2.2L12 19.5l-2.2-6.3L3.5 11l6.3-2.2z" fill="currentColor" /><path d="M19 17.5l.8 1.7 1.7.8-1.7.8-.8 1.7-.8-1.7-1.7-.8 1.7-.8z" fill="currentColor" /></LineIcon>;
        const EnvelopeGlyph = (p) => <LineIcon size={18} {...p}><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="M3.8 6.8l8.2 6.2 8.2-6.2" /></LineIcon>;
        const HOVERABLE = 'a, button, input, textarea, .group, .cursor-pointer';

        const CustomCursor = () => {
            const cursorRef = useRef(null);

            useEffect(() => {
                // Two delegated listeners instead of a pair on every hoverable
                // element plus a MutationObserver that re-queried the whole
                // document on each DOM change. On a case study with two dozen
                // sections that re-scan ran constantly while the page built
                // itself, competing with first paint.
                let frame = null;
                let x = 0;
                let y = 0;

                const paint = () => {
                    frame = null;
                    const el = cursorRef.current;
                    if (el) {
                        el.style.left = `${x}px`;
                        el.style.top = `${y}px`;
                    }
                };

                const onMove = (event) => {
                    x = event.clientX;
                    y = event.clientY;
                    if (frame === null) frame = requestAnimationFrame(paint);
                };

                const onOver = (event) => {
                    const target = event.target;
                    if (target && target.closest && target.closest(HOVERABLE)) {
                        cursorRef.current?.classList.add('hovered');
                    }
                };

                const onOut = (event) => {
                    const next = event.relatedTarget;
                    if (!next || !next.closest || !next.closest(HOVERABLE)) {
                        cursorRef.current?.classList.remove('hovered');
                    }
                };

                window.addEventListener('mousemove', onMove, { passive: true });
                document.addEventListener('mouseover', onOver, { passive: true });
                document.addEventListener('mouseout', onOut, { passive: true });

                return () => {
                    window.removeEventListener('mousemove', onMove);
                    document.removeEventListener('mouseover', onOver);
                    document.removeEventListener('mouseout', onOut);
                    if (frame !== null) cancelAnimationFrame(frame);
                };
            }, []);

            return <div ref={cursorRef} className="custom-cursor hidden md:block"></div>;
        };

        // ============================================================
        // THEME
        //
        // Three states, not two: "system" follows the OS and is the default,
        // "light" and "dark" are explicit overrides. Only an override is
        // stored, so a visitor who never touches the control keeps following
        // their OS forever, including when they change it.
        //
        // The attribute is written to <html> by an inline script in
        // index.html before first paint, so there is no flash of the wrong
        // theme. This hook keeps that attribute in sync afterwards.
        // ============================================================

        const THEME_KEY = 'pa-theme';
        const THEME_ORDER = ['system', 'light', 'dark'];

        const readStoredTheme = () => {
            try {
                const saved = window.localStorage.getItem(THEME_KEY);
                return THEME_ORDER.includes(saved) ? saved : 'system';
            } catch {
                // Private mode, or site data blocked. Following the OS is a
                // perfectly good answer; it just will not be remembered.
                return 'system';
            }
        };

        const useTheme = () => {
            const [choice, setChoice] = useState(readStoredTheme);
            const [systemDark, setSystemDark] = useState(
                () => window.matchMedia('(prefers-color-scheme: dark)').matches
            );

            // Track the OS while "system" is selected, so the page follows a
            // sunset schedule without a reload.
            useEffect(() => {
                const query = window.matchMedia('(prefers-color-scheme: dark)');
                const sync = () => setSystemDark(query.matches);
                query.addEventListener('change', sync);
                return () => query.removeEventListener('change', sync);
            }, []);

            const resolved = choice === 'system' ? (systemDark ? 'dark' : 'light') : choice;

            useLayoutEffect(() => {
                const root = document.documentElement;
                if (choice === 'system') root.removeAttribute('data-theme');
                else root.setAttribute('data-theme', choice);

                // Browser UI (mobile address bar) should match the page.
                const meta = document.querySelector('meta[name="theme-color"]');
                if (meta) meta.setAttribute('content', getComputedStyle(root).getPropertyValue('--ground').trim());
            }, [choice, resolved]);

            const select = (next) => {
                setChoice(next);
                try {
                    if (next === 'system') window.localStorage.removeItem(THEME_KEY);
                    else window.localStorage.setItem(THEME_KEY, next);
                } catch {
                    // Not fatal: the choice still applies for this visit.
                }
            };

            return { choice, resolved, select };
        };

        // Segmented control, built like the Short / Full switch on the case
        // studies so it reads as part of the same system.
        const ThemeSwitch = ({ choice, onSelect, className = '', compact = false }) => {
            const options = [
                { value: 'system', label: 'System', Icon: Monitor },
                { value: 'light', label: 'Light', Icon: Sun },
                { value: 'dark', label: 'Dark', Icon: Moon }
            ];

            return (
                <div className={className}>
                    {!compact && <p className="label mb-3">Theme</p>}
                    <div
                        role="group"
                        aria-label="Colour theme"
                        className="inline-flex items-center gap-0.5 rounded-full bg-sunk p-1"
                    >
                        {options.map(({ value, label, Icon }) => {
                            const active = choice === value;
                            return (
                                <button
                                    key={value}
                                    type="button"
                                    onClick={() => onSelect(value)}
                                    aria-pressed={active}
                                    title={label}
                                    className={`flex items-center justify-center w-7 h-7 rounded-full transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focusring ${active
                                        ? 'bg-surface text-ink [box-shadow:var(--shadow-control)]'
                                        : 'text-muted hover:text-ink'
                                        }`}
                                >
                                    <Icon size={14} aria-hidden="true" />
                                    <span className="sr-only">{label}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            );
        };

        // Scroll-reveal, shared by Reveal / Rise / Masked.
        //
        // The important part is the synchronous viewport test in
        // useLayoutEffect: anything already on screen when the component
        // mounts renders visible on the very first paint, with no transition
        // and no waiting for an IntersectionObserver callback. Previously
        // every element started at opacity-0 and faded for a full second even
        // when it was the first thing on the page, so the masthead text
        // arrived long after the layout did.
        //
        // Only content that is genuinely below the fold animates.
        // One layout watcher shared by every reveal on the page, rather than a
        // ResizeObserver each. A case study mounts around eighty of them, and
        // they all care about the same question: has the page reflowed?
        // Tailwind's runtime stylesheet, the webfonts and late images all move
        // things after React has measured.
        //
        // It lives in the head script now so the scroll engine can share the
        // same observer and use it before React exists.
        const watchLayout = window.__layout.watch;

        const useReveal = () => {
            const ref = useRef(null);
            // Starts VISIBLE, and only hides itself once measurement has
            // confirmed it is genuinely below the fold.
            //
            // The order matters, and getting it backwards is what made
            // mastheads render blank. Tailwind here is a *runtime*
            // dependency: it generates its CSS after React has already put
            // the DOM in place. useLayoutEffect therefore measures against a
            // half-styled layout, and elements sitting in plain view can
            // measure as "below the fold". Starting hidden meant that a bad
            // measurement left real content invisible until some later event
            // happened to re-trigger it, which is why scrolling down and back
            // up "fixed" it.
            //
            // Starting visible inverts the failure: the worst a wrong
            // measurement can now do is skip an animation. It can never hide
            // the page. useLayoutEffect runs before paint, so genuinely
            // below-fold content still hides without flashing first.
            //
            // 'instant' -> painted now | 'pending' -> below the fold, hidden
            // | 'animate' -> came into view, play the transition
            const [phase, setPhase] = useState('instant');

            useLayoutEffect(() => {
                const el = ref.current;
                if (!el) return;
                if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

                const top = () => el.getBoundingClientRect().top;

                // Only content comfortably past the fold is ever hidden.
                //
                // This is the safeguard that matters. Measuring here happens
                // before Tailwind's runtime stylesheet and the webfonts have
                // settled, so the number can be wrong — and a masthead that
                // measures wrong used to end up hidden with nothing to bring
                // it back until the reader scrolled away and returned. With a
                // full viewport of margin, everything a visitor sees on
                // arrival is painted no matter what the measurement says. The
                // cost is that a little below-fold content skips its
                // animation; the benefit is that the page is never blank.
                if (top() <= window.innerHeight * 1.2) return;

                setPhase('pending');

                let settled = false;
                const show = () => {
                    if (settled) return;
                    settled = true;
                    setPhase('animate');
                    observer.disconnect();
                };

                const observer = new IntersectionObserver(([entry]) => {
                    if (entry.isIntersecting) show();
                }, { threshold: 0, rootMargin: '0px 0px -60px 0px' });
                observer.observe(el);

                // Anything that has since risen into view gets shown rather
                // than waiting for a scroll that may never come.
                const recheck = () => { if (top() < window.innerHeight) show(); };
                const frame = requestAnimationFrame(recheck);
                const timers = [setTimeout(recheck, 300), setTimeout(recheck, 1200)];
                window.addEventListener('load', recheck);
                const stopWatching = watchLayout(recheck);
                if (document.fonts && document.fonts.ready) {
                    document.fonts.ready.then(recheck).catch(() => { });
                }

                return () => {
                    observer.disconnect();
                    cancelAnimationFrame(frame);
                    timers.forEach(clearTimeout);
                    window.removeEventListener('load', recheck);
                    stopWatching();
                };
            }, []);

            return [ref, phase];
        };

        // Stagger is a garnish, not a queue. Call sites pass values up to
        // 320ms; capping keeps the last item in a group from arriving a third
        // of a second after the first.
        const staggerMs = (delay) => Math.min(delay, 160);

        const Reveal = ({ children, delay = 0, className = '' }) => {
            const [ref, phase] = useReveal();
            const shown = phase !== 'pending';
            const animated = phase === 'animate';

            return (
                <div
                    ref={ref}
                    className={`transform ${animated ? 'transition-all duration-500' : ''} ${shown ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} ${className}`}
                    style={animated ? { transitionDelay: `${staggerMs(delay)}ms` } : undefined}
                >
                    {children}
                </div>
            );
        };

        // ============================================================
        // ABOUT — "Praise, Unfiltered"
        // A chaptered visual essay. Shares the site's type, palette,
        // borders and grayscale-to-colour photography; the only thing
        // that changes chapter to chapter is the composition.
        // ============================================================

        const usePrefersReducedMotion = () => {
            const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
            useEffect(() => {
                const query = window.matchMedia('(prefers-reduced-motion: reduce)');
                const sync = () => setReduced(query.matches);
                query.addEventListener('change', sync);
                return () => query.removeEventListener('change', sync);
            }, []);
            return reduced;
        };

        const useInView = (threshold = 0.15) => {
            const ref = useRef(null);
            const [inView, setInView] = useState(false);
            useEffect(() => {
                const el = ref.current;
                if (!el) return;
                const observer = new IntersectionObserver(([entry]) => {
                    if (entry.isIntersecting) {
                        setInView(true);
                        observer.unobserve(entry.target);
                    }
                }, { threshold });
                observer.observe(el);
                return () => observer.disconnect();
            }, [threshold]);
            return [ref, inView];
        };

        // Very small parallax: a plate drifts at most `strength/2` px either side
        // of its layout position. Desktop only — on a phone it just costs battery.
        const useDrift = (strength = 0) => {
            const ref = useRef(null);
            const reduced = usePrefersReducedMotion();

            useEffect(() => {
                const el = ref.current;
                if (!el || !strength || reduced) return;
                if (!window.matchMedia('(min-width: 1024px)').matches) return;

                let frame = null;
                const apply = () => {
                    frame = null;
                    const rect = el.getBoundingClientRect();
                    const progress = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight;
                    const offset = Math.max(-1, Math.min(1, progress)) * -strength;
                    el.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`;
                };
                const onScroll = () => { if (frame === null) frame = requestAnimationFrame(apply); };

                apply();
                window.addEventListener('scroll', onScroll, { passive: true });
                window.addEventListener('resize', onScroll);
                return () => {
                    window.removeEventListener('scroll', onScroll);
                    window.removeEventListener('resize', onScroll);
                    if (frame !== null) cancelAnimationFrame(frame);
                    el.style.transform = '';
                };
            }, [strength, reduced]);

            return ref;
        };

        const EASE = 'ease-[cubic-bezier(0.16,1,0.3,1)]';

        const Rise = ({ children, delay = 0, from = 'up', className = '' }) => {
            const [ref, phase] = useReveal();
            const shown = phase !== 'pending';
            const animated = phase === 'animate';
            const resting = from === 'left' ? '-translate-x-8 opacity-0'
                : from === 'right' ? 'translate-x-8 opacity-0'
                    : 'translate-y-10 opacity-0';

            return (
                <div
                    ref={ref}
                    className={`${className} ${animated ? `transition-all duration-[600ms] ${EASE}` : ''} ${shown ? 'translate-x-0 translate-y-0 opacity-100' : resting}`}
                    style={animated ? { transitionDelay: `${staggerMs(delay)}ms` } : undefined}
                >
                    {children}
                </div>
            );
        };

        // Headline reveal: the line slides up from behind its own edge. On a
        // headline that is already on screen there is nothing to reveal, so it
        // simply paints in place.
        const Masked = ({ children, delay = 0, className = '' }) => {
            const [ref, phase] = useReveal();
            const shown = phase !== 'pending';
            const animated = phase === 'animate';

            return (
                <div ref={ref} className={`story-mask ${className}`}>
                    <div
                        className={`${animated ? `transition-transform duration-[650ms] ${EASE}` : ''} ${shown ? 'translate-y-0' : 'translate-y-full'}`}
                        style={animated ? { transitionDelay: `${staggerMs(delay)}ms` } : undefined}
                    >
                        {children}
                    </div>
                </div>
            );
        };

        // --- The photographs -------------------------------------------------
        // Pre-cropped to the aspect ratio they're shown at, so nothing is
        // re-cropped in the browser and no face is ever cut off. Two widths of
        // each; `-sm` is the 800px file phones actually download.
        const STORY_PHOTOS = {
            // The keys are positions, not filenames: the studio portrait opens
            // the page and the informal one closes it, so the two files are
            // swapped relative to how they were originally exported.
            introPortrait: { file: 'story-closing-portrait', w: 1325, h: 1752, alt: 'Studio portrait of Praise Akinde.' },
            peopleHero: { file: 'story-people-hero', w: 1600, h: 1202, alt: 'Praise Akinde and two friends sitting on campus steps in white shirts covered in signatures.' },
            peopleUni: { file: 'story-people-uni', w: 1600, h: 1600, alt: 'Praise Akinde and six fellow students crowded into a selfie outside a university building.' },
            peopleWork: { file: 'story-people-work', w: 1600, h: 1067, alt: 'Praise Akinde with two teammates in matching team shirts, standing by a roadside.' },
            peopleBuilding: { file: 'story-people-building', w: 1600, h: 1067, alt: 'Three people working side by side at laptops in a studio.' },
            teachClassOne: { file: 'story-teach-class-01', w: 1600, h: 1200, alt: 'Praise Akinde teaching a room of school pupils at laptops, code showing on the screen behind him.' },
            teachStudents: { file: 'story-teach-students', w: 1600, h: 2133, alt: 'Praise Akinde standing outdoors with a group of school pupils in uniform.' },
            teachClassTwo: { file: 'story-teach-class-02', w: 1600, h: 1067, alt: 'A wider view of the same classroom while the session is being set up.' },
            teachSpeaking: { file: 'story-teach-speaking', w: 1024, h: 1280, alt: 'Praise Akinde speaking on stage beside a lectern, microphone in hand.' },
            desk: { file: 'story-desk', w: 1280, h: 960, alt: 'Praise Akinde at his desk with headphones in, working on a design across a monitor and a laptop.' },
            deskMono: { file: 'story-desk-mono', w: 720, h: 960, alt: 'A second frame of the same working session, in black and white.' },
            lifeFriends: { file: 'story-life-friends', w: 1600, h: 2133, alt: 'Praise Akinde and a friend laughing with their arms around each other on a lawn.' },
            lifeGraduation: { file: 'story-life-graduation', w: 1600, h: 900, alt: 'Praise Akinde and three friends in signature-covered shirts on a campus road.' },
            lifeField: { file: 'story-life-field', w: 1600, h: 1200, alt: 'Praise Akinde and friends sitting out on a field.' },
            lifeCar: { file: 'story-life-car', w: 1600, h: 900, alt: 'Praise Akinde and two friends standing beside a car.' },
            closingPortrait: { file: 'story-intro-portrait', w: 1600, h: 2000, alt: 'Praise Akinde seated in front of a whiteboard, looking straight at the camera.' }
        };

        const Plate = ({
            photo, note, index, delay = 0, drift = 0, tilt = 0, lifted = false, eager = false,
            sizes = '100vw', className = '', noteClassName = ''
        }) => {
            const shot = STORY_PHOTOS[photo];
            const driftRef = useDrift(drift);
            const base = `/assets/about/${shot.file}`;

            return (
                // Tilt sits on the figure so the caption stays square to its own
                // photograph; the shadow sits on the frame so a layered plate reads
                // as a photograph on top of a photograph, never as a card.
                <figure
                    className={`story-plate group relative m-0 ${className}`}
                    style={tilt ? { transform: `rotate(${tilt}deg)` } : undefined}
                >
                    <div ref={driftRef}>
                        <Rise delay={delay}>
                            <div
                                className={`story-frame ${lifted ? 'shadow-[var(--shadow-lifted)]' : ''}`}
                                style={{ aspectRatio: `${shot.w} / ${shot.h}` }}
                            >
                                <img
                                    className="story-photo"
                                    src={`${base}.jpg`}
                                    srcSet={shot.w > 800 ? `${base}-sm.jpg 800w, ${base}.jpg ${shot.w}w` : undefined}
                                    sizes={sizes}
                                    width={shot.w}
                                    height={shot.h}
                                    alt={shot.alt}
                                    loading={eager ? 'eager' : 'lazy'}
                                    decoding="async"
                                />
                            </div>
                            {note && (
                                <figcaption className={`story-note flex items-baseline gap-3 pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted ${noteClassName}`}>
                                    {index && <span className="shrink-0">{index}</span>}
                                    <span>{note}</span>
                                </figcaption>
                            )}
                        </Rise>
                    </div>
                </figure>
            );
        };

        // The one repeated element on the page: a hairline and two mono marks
        // that keep five very different chapters reading as one story.
        const ChapterMark = ({ n, title, className = '' }) => (
            <Rise className={className}>
                <div className="flex items-center gap-4">
                    <span className="inline-flex items-center gap-2 rounded-full bg-surface ring-1 ring-rule pl-1.5 pr-4 py-1.5 text-[13px] font-semibold text-ink min-w-0 max-w-full">
                        <span className="grid place-items-center shrink-0 min-w-[24px] h-6 px-1.5 rounded-full text-[11px] font-mono" style={{ background: 'var(--tone-solid, var(--inverse))', color: 'var(--tone-on, var(--on-inverse))' }}>{n}</span>
                        <span className="min-w-0">{title}</span>
                    </span>
                    <span aria-hidden="true" className="flex-1 h-px bg-rule"></span>
                </div>
            </Rise>
        );

        const Body = ({ children, className = '' }) => (
            <p className={`text-base md:text-lg text-body leading-relaxed ${className}`}>{children}</p>
        );

        // --- About Component ---
        // No scroll-to-top effect here: the route effect in <Portfolio> is the
        // single owner of scroll on navigation, and a mount-time scrollTo would
        // override the reload restore.
        const AboutPage = ({ onBack }) => {

            return (
                <div className="min-h-screen bg-ground overflow-x-clip">

                    {/* ==================================================
                        INTRODUCTION
                        Entry point. Deliberately short: a name, four words,
                        two paragraphs, one portrait holding the right edge.
                       ================================================== */}
                    <header className="bg-surface border-b border-rule px-8 md:px-12 lg:px-20 pt-8 md:pt-10 lg:pt-12 pb-16 md:pb-20 lg:pb-24">
                        <button
                            onClick={onBack}
                            className="group flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted mb-10 md:mb-14 hover:text-ink transition-colors"
                        >
                            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
                            Back to Home
                        </button>

                        <div className="flex items-baseline justify-between gap-6 border-t border-ink pt-4 mb-10 md:mb-16">
                            <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-ink">About</span>
                            <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted">Praise, Unfiltered</span>
                        </div>

                        <div className="grid grid-cols-12 gap-x-4 md:gap-x-6 lg:gap-x-8">
                            <div className="col-span-12 lg:col-span-7">
                                <Masked>
                                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[1.05] text-ink">
                                        Hi, I’m Praise.
                                    </h1>
                                </Masked>

                                <Rise delay={150}>
                                    <div className="mt-8 md:mt-10 text-2xl md:text-3xl font-medium tracking-tight leading-[1.35]">
                                        <span className="block text-ink">Designer.</span>
                                        <span className="block text-ink">Builder.</span>
                                        <span className="block text-ink">Teacher.</span>
                                        <span className="block text-muted">Perpetually curious.</span>
                                    </div>
                                </Rise>
                            </div>

                            {/* Portrait spans both rows of the left column, so it sets the
                                height of the masthead instead of being stacked into it. */}
                            <div className="col-span-9 col-start-3 mt-12 sm:col-span-7 sm:col-start-5 lg:col-span-4 lg:col-start-9 lg:row-span-2 lg:mt-0 lg:self-stretch">
                                <Plate
                                    photo="introPortrait"
                                    eager
                                    index="Fig. 00"
                                    note="Portrait"
                                    sizes="(min-width: 1024px) 30vw, 60vw"
                                />
                            </div>

                            <div className="col-span-12 lg:col-span-6 mt-12 lg:mt-14 space-y-5">
                                <Rise delay={100}>
                                    <Body>
                                        I like making things, learning things, and being around people who are trying to make
                                        something meaningful. My journey hasn’t really been a straight line, and I don’t think
                                        I would want it to be.
                                    </Body>
                                </Rise>
                                <Rise delay={180}>
                                    <Body>
                                        A lot of who I am today has come from the people I’ve met, the things I’ve tried, and
                                        the experiences that pushed me outside what I already knew.
                                    </Body>
                                </Rise>
                            </div>
                        </div>
                    </header>

                    {/* ==================================================
                        01 — PEOPLE
                        Collage. Energetic, asymmetric, one deliberate overlap.
                       ================================================== */}
                    <section className="px-8 md:px-12 lg:px-20 py-20 md:py-28 lg:py-32 border-b border-rule">
                        <ChapterMark n="01" title="People" className="mb-12 md:mb-16" />

                        <div className="grid grid-cols-12 gap-x-4 md:gap-x-6 lg:gap-x-8">
                            <div className="col-span-12 lg:col-span-8">
                                <Masked>
                                    <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter leading-[1.05] text-ink">
                                        I didn’t get here alone.
                                    </h2>
                                </Masked>
                            </div>

                            <div className="col-span-8 col-start-5 mt-12 lg:col-span-3 lg:col-start-10 lg:mt-0 lg:-mt-4">
                                <Plate
                                    photo="peopleUni"
                                    note="University"
                                    delay={120}
                                    drift={26}
                                    sizes="(min-width: 1024px) 22vw, 55vw"
                                />
                            </div>
                        </div>

                        {/* Dominant frame, pushed out to the left margin, with the
                            work frame layered over its bottom-right corner. */}
                        <div className="grid grid-cols-12 gap-x-4 md:gap-x-6 lg:gap-x-8 mt-14 lg:mt-12">
                            <div className="col-span-12 lg:col-span-9 lg:-ml-20">
                                <Plate
                                    photo="peopleHero"
                                    sizes="(min-width: 1024px) 66vw, 100vw"
                                />
                            </div>

                            <div className="hidden lg:block lg:col-span-3 lg:col-start-10 lg:pl-2">
                                <Rise delay={200}>
                                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted leading-loose">
                                        Good people<br />
                                        The journey
                                    </p>
                                </Rise>
                            </div>

                            <div className="col-span-9 col-start-4 -mt-10 z-10 sm:col-span-7 sm:col-start-6 lg:col-span-4 lg:col-start-8 lg:-mt-40">
                                <Plate
                                    photo="peopleWork"
                                    note="Work"
                                    tilt={-1.2}
                                    lifted
                                    drift={-18}
                                    sizes="(min-width: 1024px) 30vw, 60vw"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-12 gap-x-4 md:gap-x-6 lg:gap-x-8 mt-16 lg:mt-24">
                            <div className="col-span-12 lg:col-span-5 space-y-5">
                                <Rise>
                                    <Body>
                                        A lot of who I am today has been shaped by the people I’ve met along the way. Friends
                                        I started with, people I’ve worked with, people I’ve learned from, and people I’ve had
                                        the privilege of building alongside.
                                    </Body>
                                </Rise>
                                <Rise delay={90}>
                                    <Body>
                                        I’ve always enjoyed being part of something bigger than myself. Some of the best things
                                        I’ve experienced started with a group of people simply deciding to figure something out
                                        together.
                                    </Body>
                                </Rise>
                                <Rise delay={180}>
                                    <Body>
                                        We’ve grown, changed, struggled, laughed, started things, abandoned things, and kept
                                        going. Looking back, I’m probably just as proud of the people I’ve shared the journey
                                        with as I am of anything I’ve built myself.
                                    </Body>
                                </Rise>
                            </div>

                            <div className="col-span-12 mt-12 lg:col-span-6 lg:col-start-7 lg:mt-14">
                                <Plate
                                    photo="peopleBuilding"
                                    note="Building alongside"
                                    drift={22}
                                    sizes="(min-width: 1024px) 44vw, 100vw"
                                />
                            </div>
                        </div>
                    </section>

                    {/* ==================================================
                        02 — TEACHING
                        Documentary. Plates in sequence, structured, calm.
                       ================================================== */}
                    <section className="bg-surface border-b border-rule px-8 md:px-12 lg:px-20 py-20 md:py-28 lg:py-32">
                        <ChapterMark n="02" title="Teaching" className="mb-12 md:mb-16" />

                        <div className="lg:-mx-20">
                            <Plate
                                photo="teachClassOne"
                                index="Pl. 01"
                                note="Giving back to kids"
                                eager={false}
                                sizes="100vw"
                                noteClassName="px-8 md:px-12 lg:px-20"
                            />
                        </div>

                        <div className="grid grid-cols-12 gap-x-4 md:gap-x-6 lg:gap-x-8 mt-16 lg:mt-24">
                            {/* Headline and the second plate share a column, so the
                                sequence keeps moving while the copy runs alongside. */}
                            <div className="col-span-12 lg:col-span-5">
                                <Masked>
                                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter leading-[1.05] text-ink">
                                        What I learn, I like to pass on.
                                    </h2>
                                </Masked>

                                <div className="mt-12 lg:mt-20">
                                    <Plate
                                        photo="teachClassTwo"
                                        index="Pl. 02"
                                        note="Before the room fills up"
                                        drift={18}
                                        sizes="(min-width: 1024px) 38vw, 100vw"
                                    />
                                </div>
                            </div>

                            <div className="col-span-12 lg:col-span-6 lg:col-start-7 mt-12 lg:mt-2 space-y-5">
                                <Rise>
                                    <Body>Somewhere along the way, I realised I really enjoy teaching.</Body>
                                </Rise>
                                <Rise delay={80}>
                                    <Body>
                                        I’ve had the opportunity to teach and mentor people in design, break down things that
                                        once felt complicated, review people’s work, answer the same question five different
                                        ways, and watch someone finally have that “ohhh, I get it now” moment.
                                    </Body>
                                </Rise>
                                <Rise delay={160}>
                                    <Body>
                                        But teaching has never felt like me simply giving knowledge away. It has made me a
                                        better designer, communicator and listener. Explaining something clearly forces you to
                                        understand it properly, and working with different people teaches you that everyone
                                        sees and solves problems differently.
                                    </Body>
                                </Rise>
                                <Rise delay={240}>
                                    <Body>I think that’s one of the reasons I enjoy building with people so much.</Body>
                                </Rise>

                                <Rise delay={320}>
                                    <p className="pt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-muted leading-loose">
                                        Explaining it clearly<br />
                                        is the real test
                                    </p>
                                </Rise>
                            </div>
                        </div>

                        {/* Two portraits in step, offset like frames on a contact sheet. */}
                        <div className="grid grid-cols-12 gap-x-4 md:gap-x-6 lg:gap-x-8 mt-16 lg:mt-28">
                            <div className="col-span-9 sm:col-span-6 lg:col-span-4 lg:col-start-2">
                                <Plate
                                    photo="teachStudents"
                                    index="Pl. 03"
                                    note="They ask better questions"
                                    drift={22}
                                    sizes="(min-width: 1024px) 30vw, 60vw"
                                />
                            </div>
                            <div className="col-span-9 col-start-4 mt-12 sm:col-span-5 sm:col-start-8 sm:mt-20 lg:col-span-4 lg:col-start-8 lg:mt-32">
                                <Plate
                                    photo="teachSpeaking"
                                    index="Pl. 04"
                                    note="In front of a room"
                                    delay={120}
                                    drift={-20}
                                    sizes="(min-width: 1024px) 30vw, 55vw"
                                />
                            </div>
                        </div>
                    </section>

                    {/* ==================================================
                        03 — CURIOSITY
                        Editorial and quiet. Mostly typography and air.
                       ================================================== */}
                    <section className="px-8 md:px-12 lg:px-20 py-20 md:py-28 lg:py-32 border-b border-rule">
                        <ChapterMark n="03" title="Curiosity" className="mb-12 md:mb-16" />

                        <div className="max-w-5xl">
                            <Masked>
                                <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter leading-[1.05] text-ink">
                                    I don’t really know how to leave things alone.
                                </h2>
                            </Masked>
                        </div>

                        <Rise delay={120}>
                            <div className="mt-12 lg:mt-16 max-w-4xl lg:columns-2 lg:gap-14 [&>p]:mb-5 [&>p:last-child]:mb-0">
                                <Body>I’m naturally curious, sometimes to my own disadvantage.</Body>
                                <Body>
                                    If I see something interesting, I want to understand how it works. If I don’t know how to
                                    do something, I usually want to try figuring it out before deciding that I can’t.
                                </Body>
                                <Body>
                                    That’s taken me through a lot of different corners of design and technology. I’ve gone from
                                    printing physical materials to graphic design to branding to product design, from designing
                                    interfaces to learning how to build them, and from simply using tools to becoming interested
                                    in how the tools themselves work.
                                </Body>
                                <Body>
                                    I like being a beginner at things. There’s something exciting about opening a door and
                                    realising you have absolutely no idea what’s on the other side.
                                </Body>
                                <Body>I’m still learning constantly. And honestly, I hope that never stops.</Body>
                            </div>
                        </Rise>

                        {/* Two frames from the same working session — one colour, one
                            mono — layered the way you'd lay them on a desk. */}
                        <div className="relative grid grid-cols-12 gap-x-4 md:gap-x-6 lg:gap-x-8 mt-20 lg:mt-32">
                            <div className="col-span-12 lg:col-span-7 lg:col-start-5">
                                <Plate
                                    photo="desk"
                                    sizes="(min-width: 1024px) 52vw, 100vw"
                                />
                            </div>
                            {/* Only a kiss of overlap on small screens — enough to read
                                as layered without hiding the subject of the frame below. */}
                            <div className="col-span-5 col-start-1 -mt-8 z-10 sm:col-span-4 sm:-mt-16 lg:col-span-3 lg:col-start-3 lg:-mt-32">
                                <Plate
                                    photo="deskMono"
                                    note="Same desk, same problem"
                                    delay={140}
                                    lifted
                                    tilt={-1}
                                    drift={-16}
                                    sizes="(min-width: 1024px) 22vw, 45vw"
                                />
                            </div>
                        </div>

                        {/* The quiet statement. Same two-tone treatment as the
                            homepage headline — held, not shouted. */}
                        <div className="mt-28 lg:mt-48 border-t border-rule pt-12 lg:pt-20">
                            <div className="max-w-5xl">
                                <Masked>
                                    <p className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[1.02] text-ink">
                                        I don’t know yet.
                                    </p>
                                </Masked>
                                <Masked delay={200}>
                                    <p className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[1.02] text-faint">
                                        But I am figuringit out.
                                    </p>
                                </Masked>
                            </div>
                        </div>
                    </section>

                    {/* ==================================================
                        04 — LIFE
                        The loosest chapter. Memories placed across the page
                        with room around them.
                       ================================================== */}
                    <section className="bg-[color-mix(in_srgb,var(--sunk)_40%,transparent)] border-b border-rule px-8 md:px-12 lg:px-20 py-20 md:py-28 lg:py-32">
                        <ChapterMark n="04" title="Life" className="mb-12 md:mb-16" />

                        <div className="grid grid-cols-12 gap-x-4 md:gap-x-6 lg:gap-x-8">
                            <div className="col-span-12 lg:col-span-7">
                                <Masked>
                                    <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter leading-[1.05] text-ink">
                                        I’m also trying to remember to live.
                                    </h2>
                                </Masked>
                            </div>
                        </div>

                        <div className="grid grid-cols-12 gap-x-4 md:gap-x-6 lg:gap-x-8 mt-14 lg:mt-20">
                            <div className="col-span-9 sm:col-span-6 lg:col-span-4">
                                <Plate
                                    photo="lifeFriends"
                                    note="Somewhere outside"
                                    drift={30}
                                    sizes="(min-width: 1024px) 30vw, 60vw"
                                />
                            </div>

                            <div className="col-span-12 mt-12 lg:col-span-6 lg:col-start-7 lg:mt-24 space-y-5">
                                <Rise>
                                    <Body>
                                        It’s easy to get caught up in the next project, the next skill, the next opportunity,
                                        the next thing I need to figure out.
                                    </Body>
                                </Rise>
                                <Rise delay={90}>
                                    <Body>But some of the moments I value most have nothing to do with work.</Body>
                                </Rise>
                                <Rise delay={180}>
                                    <Body>
                                        Being outside. Laughing with friends. Random university memories. Celebrating
                                        milestones. Taking pictures that weren’t meant for a portfolio. Having conversations
                                        that go nowhere. Just being present.
                                    </Body>
                                </Rise>
                            </div>
                        </div>

                        <div className="grid grid-cols-12 gap-x-4 md:gap-x-6 lg:gap-x-8 mt-16 lg:mt-4">
                            <div className="col-span-12 lg:col-span-8 lg:col-start-5 lg:-mr-20">
                                <Plate
                                    photo="lifeGraduation"
                                    note="Graduation"
                                    tilt={0.8}
                                    sizes="(min-width: 1024px) 62vw, 100vw"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-12 gap-x-4 md:gap-x-6 lg:gap-x-8 mt-16 lg:mt-28">
                            <div className="col-span-10 sm:col-span-6 lg:col-span-5">
                                <Plate
                                    photo="lifeField"
                                    note="Just one of those days"
                                    drift={18}
                                    sizes="(min-width: 1024px) 38vw, 70vw"
                                />
                            </div>
                            <div className="col-span-10 col-start-3 mt-12 sm:col-span-6 sm:col-start-7 sm:mt-20 lg:col-span-5 lg:col-start-8 lg:mt-40">
                                <Plate
                                    photo="lifeCar"
                                    note="No particular reason"
                                    delay={120}
                                    drift={-20}
                                    sizes="(min-width: 1024px) 38vw, 70vw"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-12 gap-x-4 md:gap-x-6 lg:gap-x-8 mt-16 lg:mt-24">
                            <div className="col-span-12 lg:col-span-6 lg:col-start-4 space-y-5">
                                <Rise>
                                    <Body>
                                        I’m ambitious about what I want to build, but I don’t want the pursuit of it to become
                                        the whole of my life.
                                    </Body>
                                </Rise>
                                <Rise delay={90}>
                                    <Body>
                                        There should still be room for good people, good memories, spontaneous plans and days
                                        that don’t need to produce anything.
                                    </Body>
                                </Rise>
                            </div>
                        </div>
                    </section>

                    {/* ==================================================
                        05 — STILL BECOMING
                        After all that, near silence.
                       ================================================== */}
                    <section className="bg-surface px-8 md:px-12 lg:px-20 pt-24 md:pt-32 lg:pt-48 pb-20 md:pb-28 lg:pb-32">
                        <ChapterMark n="05" title="Still Becoming" className="mb-16 md:mb-24 lg:mb-32" />

                        <div className="grid grid-cols-12 gap-x-4 md:gap-x-6 lg:gap-x-8">
                            <div className="col-span-12 lg:col-span-7">
                                <Masked>
                                    <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[1.02] text-ink">
                                        Still becoming.
                                    </h2>
                                </Masked>

                                <div className="mt-12 lg:mt-20 max-w-md space-y-5">
                                    <Rise delay={100}>
                                        <Body>I don’t have everything figured out. I’m improving and learning every day.</Body>
                                    </Rise>
                                    <Rise delay={180}>
                                        <Body>There’s still a lot I want to learn, build, experience and become.</Body>
                                    </Rise>
                                    <Rise delay={260}>
                                        <Body>For now, I’m enjoying the process.</Body>
                                    </Rise>
                                </div>
                            </div>

                            <div className="col-span-7 col-start-6 mt-16 sm:col-span-5 sm:col-start-8 lg:col-span-3 lg:col-start-10 lg:mt-0">
                                <Plate
                                    photo="closingPortrait"
                                    drift={24}
                                    sizes="(min-width: 1024px) 22vw, 50vw"
                                />
                            </div>
                        </div>

                        <Rise>
                            <div className="mt-24 lg:mt-40 border-t border-rule pt-6 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
                                <span className="text-lg font-bold tracking-tight text-ink">Praise Akinde</span>
                                <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted">
                                    Designer / Builder / Human
                                </span>
                            </div>
                        </Rise>
                    </section>

                    {/* Hands back to the site: same dark closing block the Resume
                        and case study pages end on. */}
                    <div data-surface="inverse" className="p-8 md:p-12 lg:p-20 bg-panel text-ink">
                        <div className="max-w-4xl">
                            <span className="font-mono text-xs text-muted uppercase tracking-widest mb-6 block">// Thanks for reading</span>
                            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter leading-tight mb-10">
                                Ready to build something <span className="text-body">clear, useful, and quietly intelligent?</span>
                            </h2>
                            <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10">
                                <a
                                    href="mailto:Akindepraise5@gmail.com"
                                    className="text-xl md:text-2xl font-bold hover:text-faint transition-colors inline-flex items-center gap-2"
                                >
                                    Akindepraise5@gmail.com <ArrowUpRight size={20} />
                                </a>
                                <button
                                    onClick={onBack}
                                    className="group font-mono text-xs uppercase tracking-widest text-faint hover:text-on-inverse transition-colors inline-flex items-center gap-2 self-start"
                                >
                                    <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
                                    Back to Home
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            );
        };

        // --- Resume Component ---
        // Scroll on navigation is owned by the route effect in <Portfolio>.
        const Resume = ({ onBack }) => {

            const experiences = [
                {
                    company: "Ewave Finance",
                    role: "Founding Product Designer",
                    period: "Jul 2025 - Present",
                    points: [
                        "Lead end-to-end product design for a stablecoin-powered neobank, partnering directly with the founder from discovery through beta launch.",
                        "Designed the responsive landing page, web application, mobile application, and scalable design system from the ground up.",
                        "Created secure user experiences for onboarding, wallet management, transfers, bill payments, and cross-border transactions.",
                        "Contributed to a beta platform that has processed over $100K in transactions."
                    ]
                },
                {
                    company: "TES Digital",
                    role: "Product Designer",
                    period: "Feb 2024 - Oct 2025",
                    note: "Digital Product Agency",
                    points: [
                        "Designed digital products for startups across fintech, SaaS, healthcare, logistics, education, and e-commerce.",
                        "Led UX improvements for multiple client products, including a Canadian fintech redesign and the Prestock website redesign.",
                        "Collaborated with founders, developers, and product teams to deliver responsive, user-centered web and mobile experiences."
                    ]
                },
                {
                    company: "TechCrush",
                    role: "UI/UX Design Lead Tutor",
                    period: "Oct 2024 - Present",
                    points: [
                        "Mentored 3,000+ aspiring product designers across multiple UI/UX bootcamp cohorts.",
                        "Led curriculum delivery and reviewed thousands of student capstone projects.",
                        "Coached students in product thinking, UX strategy, and portfolio development."
                    ]
                },
                {
                    company: "Swift Connect",
                    role: "Contract Product Designer",
                    period: "Aug 2024 - Dec 2024",
                    points: [
                        "Led the design of the mobile app, web application, website, and admin dashboard.",
                        "Worked closely with founders and developers to deliver intuitive fintech experiences."
                    ]
                },
                {
                    company: "Renitrust",
                    role: "Product Designer",
                    period: "Aug 2022 - May 2023",
                    points: [
                        "Redesigned key web and mobile fintech experiences through UX research and interface improvements.",
                        "Collaborated with cross-functional teams to improve usability and customer experience."
                    ]
                }
            ];

            const skillGroups = [
                {
                    label: "Product",
                    items: ["Product Strategy", "Product Discovery", "UX Design", "User Research", "Information Architecture", "User Flows", "Wireframing", "Prototyping", "Design Systems", "Usability Testing"]
                },
                {
                    label: "Tools",
                    items: ["Figma", "FigJam", "Adobe Illustrator", "Adobe Photoshop"]
                },
                {
                    label: "AI & Technical",
                    items: ["AI-assisted Product Development (Vibe Coding)", "HTML", "CSS", "JavaScript"]
                }
            ];

            return (
                <div className="min-h-screen pb-6">
                    <div className="max-w-6xl mx-auto px-5 md:px-8">
                        <header className="pt-8 md:pt-14 pb-12 md:pb-16">
                            <button onClick={onBack} className="pill-btn pill-btn-ghost !py-2 !px-4 !text-sm mb-12 group">
                                <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
                                Back to Home
                            </button>
                            <Reveal>
                                <p className="label mb-5">Product Designer • Fintech • AI • Web3</p>
                                <h1 className="text-6xl md:text-8xl font-bold tracking-[-0.045em] leading-none mb-10">Resume</h1>
                                <p className="text-2xl md:text-[32px] leading-[1.3] font-semibold tracking-[-0.02em] text-faint max-w-4xl">
                                    <span className="text-ink">Product Designer with 4+ years of experience designing fintech, AI, SaaS, and Web3 products from concept to launch.</span>{' '}
                                    I partner with founders and engineers to transform complex ideas into intuitive digital experiences across web and mobile, with expertise in product strategy, UX design, design systems, and AI-assisted product development.
                                </p>
                            </Reveal>
                        </header>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                            <section className="card p-5 md:p-8 lg:col-span-8">
                                <h2 className="text-2xl md:text-3xl font-semibold tracking-[-0.025em] mb-6 px-1">Experience</h2>
                                <div className="space-y-3">
                                    {experiences.map((exp, i) => (
                                        <Reveal key={i} delay={i * 50}>
                                            <div className="card-sunk p-5 md:p-7">
                                                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-1">
                                                    <h3 className="text-xl md:text-2xl font-semibold tracking-[-0.02em]">{exp.company}</h3>
                                                    <span className="font-mono text-[13px] text-muted whitespace-nowrap">{exp.period}</span>
                                                </div>
                                                <div className="flex flex-wrap items-center gap-2 mb-5">
                                                    <span className="text-[15px] text-body-strong">{exp.role}</span>
                                                    {exp.note && <span className="chip !py-0.5 !text-[12px]">{exp.note}</span>}
                                                </div>
                                                <ul className="space-y-2.5">
                                                    {exp.points.map((point, p) => (
                                                        <li key={p} className="flex items-start gap-3 text-[16px] text-body leading-relaxed">
                                                            <span className="w-1.5 h-1.5 bg-[color:var(--accent)] rounded-full mt-[10px] shrink-0"></span>
                                                            <span>{point}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </Reveal>
                                    ))}
                                </div>
                            </section>

                            <div className="lg:col-span-4 grid gap-5 lg:sticky lg:top-24">
                                <section className="card p-6 md:p-8">
                                    <h2 className="text-2xl font-semibold tracking-[-0.025em] mb-6">Skills</h2>
                                    <div className="space-y-6">
                                        {skillGroups.map((group) => (
                                            <div key={group.label}>
                                                <h3 className="label mb-3">{group.label}</h3>
                                                <div className="flex flex-wrap gap-2">
                                                    {group.items.map((skill) => (
                                                        <span key={skill} className="chip !bg-sunk !shadow-none">{skill}</span>
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </section>

                                <section className="card p-6 md:p-8">
                                    <h2 className="label mb-4">Education</h2>
                                    <h3 className="text-xl font-semibold tracking-[-0.02em]">Caleb University</h3>
                                    <p className="text-[15px] text-muted mt-1">B.Sc. Computer Science</p>
                                </section>

                                <section data-surface="inverse" className="rounded-[28px] bg-[#111113] text-ink p-6 md:p-8">
                                    <h2 className="text-2xl md:text-3xl font-semibold tracking-[-0.025em] mb-6">Want a PDF version?</h2>
                                    <a href="/assets/Praise%20Akinde%20Resume.pdf" download="Praise_Akinde_Resume.pdf" className="pill-btn bg-white text-[#111113]">
                                        <DownloadSimple size={16} /> Download Resume
                                    </a>
                                </section>
                            </div>
                        </div>
                    </div>
                </div>
            );
        };

        // --- Case Study Component ---
        // Scroll on navigation is owned by the route effect in <Portfolio>.
        // Removing the mount-time scrollTo that used to live here also fixes a
        // conditional-hook violation: it was declared after the early return
        // below, so hook order changed whenever `project` was missing.
        const CaseStudy = ({ project, onBack, onNext }) => {
            const [activeTab, setActiveTab] = useState(0);

            if (!project) return null;

            const sectionCard = (eyebrow, title, children, tinted = false) => (
                <Reveal>
                    <section className={`rounded-[28px] p-6 md:p-10 ${tinted ? '' : 'card'}`} style={tinted ? { background: 'var(--tone-soft)' } : undefined}>
                        <p className="label mb-3" style={tinted ? { color: 'var(--tone-ink)' } : undefined}>{eyebrow}</p>
                        <h2 className="text-2xl md:text-4xl font-semibold tracking-[-0.03em] mb-6 text-ink">{title}</h2>
                        {children}
                    </section>
                </Reveal>
            );

            return (
                <div className={`min-h-screen bg-ground tone-${project.id}`}>
                    <div className="case-bar sticky top-3 z-40 mx-auto mt-3 w-fit max-w-[calc(100%-1.5rem)] rounded-full glass ring-1 ring-rule shadow-[var(--shadow-bar)] p-1.5 flex items-center gap-2 md:gap-5">
                        <button
                            onClick={onBack}
                            className="group flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted hover:text-ink transition-colors"
                        >
                            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
                            Back to Works
                        </button>
                        <span className="font-bold text-sm tracking-tight hidden md:block pr-3">{project.title}</span>
                    </div>

                    <div className="max-w-6xl mx-auto px-5 md:px-8">
                        {/* Header */}
                        <header className="pt-14 md:pt-20 pb-10 md:pb-14">
                            <Reveal>
                                <span className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-[13px] font-semibold mb-8" style={{ background: 'var(--tone-soft)', color: 'var(--tone-ink)' }}>
                                    <span className="w-2 h-2 rounded-full" style={{ background: 'var(--tone)' }}></span>
                                    {project.client}
                                </span>
                                <h1 className="text-6xl md:text-8xl font-bold tracking-[-0.045em] mb-8 text-ink leading-[0.95]">
                                    {project.title}
                                </h1>
                                <p className="text-2xl md:text-[30px] font-semibold tracking-[-0.02em] text-faint leading-[1.3] max-w-3xl">
                                    {project.desc}
                                </p>
                                {project.prototypeLink && (
                                    <a
                                        href={project.prototypeLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="pill-btn pill-btn-solid mt-8"
                                    >
                                        {project.linkLabel || "View Prototype"} <ArrowUpRight size={16} />
                                    </a>
                                )}
                            </Reveal>

                            {/* Meta */}
                            <Reveal delay={100}>
                                <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3">
                                    {[['Role', project.role], ['Year', project.year], ['Client', project.client], ['Timeline', project.timeline]].map(([k, v]) => (
                                        <div key={k} className="card p-5">
                                            <span className="label block mb-2">{k}</span>
                                            <span className="font-medium text-[15px] text-ink">{v}</span>
                                        </div>
                                    ))}
                                </div>
                            </Reveal>
                        </header>

                        {/* Hero Image */}
                        <Reveal delay={200}>
                            <div className="media-frame rounded-[32px] overflow-hidden mb-16 md:mb-20 bg-sunk shadow-[var(--shadow-media)]">
                                <img src={project.image} alt={project.title} className="w-full h-auto" />
                            </div>
                        </Reveal>

                        <div className="max-w-4xl mx-auto grid gap-5 mb-16 md:mb-20">
                            {sectionCard('Overview', 'The Context', (
                                <p className="text-lg md:text-xl text-body-strong leading-relaxed">{project.longDesc}</p>
                            ))}
                            {sectionCard('The Challenge', 'Defining the Problem', (
                                <p className="text-lg md:text-xl text-body-strong leading-relaxed">{project.challenge}</p>
                            ))}
                            {sectionCard('The Solution', 'Crafting the Experience', (
                                <>
                                    <p className="text-lg md:text-xl text-body-strong leading-relaxed mb-8">{project.solution}</p>
                                    {/* Only real points. This used to fall back to three
                                        generic bullets when a project had none, which
                                        invented claims the work never made. */}
                                    {project.solutionPoints && project.solutionPoints.length > 0 && (
                                        <ul className="grid sm:grid-cols-2 gap-3">
                                            {project.solutionPoints.map((point, index) => (
                                                <li key={index} className="card-sunk flex items-start gap-3 p-4 text-[15px] text-body-strong leading-relaxed">
                                                    <CheckCircle size={20} className="shrink-0 mt-0.5 text-[color:var(--tone)]" />
                                                    <span>{point}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </>
                            ))}
                        </div>

                        {/* Product surfaces, as tabs */}
                        {project.surfaces && (
                            <Reveal>
                                <div className="mb-16 md:mb-20">
                                    <p className="label mb-6 text-center">Product Surfaces</p>
                                    <div className="flex justify-center mb-8">
                                        <div className="inline-flex flex-wrap justify-center gap-1 rounded-full bg-sunk p-1">
                                            {project.surfaces.map((surface, index) => (
                                                <button
                                                    key={surface.id}
                                                    onClick={() => setActiveTab(index)}
                                                    className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${activeTab === index
                                                        ? '[box-shadow:var(--shadow-control)]'
                                                        : 'text-muted hover:text-ink'
                                                        }`}
                                                    style={activeTab === index ? { background: 'var(--tone-solid)', color: 'var(--tone-on)' } : undefined}
                                                >
                                                    {surface.label}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="card p-5 md:p-10">
                                        <div className="mb-8 text-center max-w-2xl mx-auto">
                                            <h3 className="text-2xl md:text-3xl font-semibold tracking-[-0.025em] mb-3">{project.surfaces[activeTab].label}</h3>
                                            <p className="text-body leading-relaxed">
                                                {project.surfaces[activeTab].summary}
                                            </p>
                                        </div>

                                        <div className="grid grid-cols-1 gap-5">
                                            {project.surfaces[activeTab].images.map((imgUrl, i) => (
                                                <div key={i} className="w-full rounded-[20px] overflow-hidden bg-sunk">
                                                    <img src={imgUrl} alt={`${project.surfaces[activeTab].label} view ${i + 1}`} className="w-full h-auto" />
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </Reveal>
                        )}

                        {/* Standard gallery (if no surfaces) */}
                        {!project.surfaces && project.gallery.length > 0 && (
                            <div className="grid grid-cols-1 gap-6 mb-16 md:mb-20">
                                {project.gallery.map((img, i) => (
                                    <Reveal key={i}>
                                        <figure className="m-0">
                                            <img src={img} alt={`${project.title} design showcase - view ${i + 1}`} className="w-full h-auto rounded-[24px] bg-sunk" />
                                            <figcaption className="text-center text-[13px] text-muted mt-3">Fig {i + 1}. Design output.</figcaption>
                                        </figure>
                                    </Reveal>
                                ))}
                            </div>
                        )}

                        {/* Outcome */}
                        {project.impact && (
                            <div className="max-w-4xl mx-auto mb-10">
                                {sectionCard('Outcome', 'Design Impact', (
                                    <p className="text-lg md:text-xl text-body-strong leading-relaxed">{project.impact}</p>
                                ), true)}
                            </div>
                        )}
                    </div>

                    {/* Next Project Footer */}
                    <button data-surface="inverse"
                        onClick={onNext}
                        className="w-full text-left p-10 md:p-16 bg-panel text-ink group hover:bg-panel-hover transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-focusring"
                    >
                        <span className="font-mono text-xs text-muted uppercase tracking-widest mb-4 block group-hover:text-ink transition-colors">Next Project</span>
                        <div className="flex items-center justify-between">
                            <span className="block text-4xl md:text-6xl font-bold tracking-tighter">View Next Case</span>
                            <ArrowRight size={32} className="transform group-hover:translate-x-4 transition-transform" />
                        </div>
                    </button>
                </div>
            );
        };

        // ============================================================
        // LONG-FORM CASE STUDIES — shared primitives
        // The generic <CaseStudy> renders one shape: overview, challenge,
        // solution, gallery. Ewave and MindWell need status labels, metric
        // grids, decision sections and image slots, so each gets its own
        // page — the same precedent the About page sets. These Study*
        // components are what keep the two reading as one system. Every
        // colour, rule and type step is borrowed from the existing design
        // language; nothing new is introduced.
        // ============================================================

        const StudyStatus = ({ kind }) => {
            const styles = {
                live: 'bg-[#E3F6EC] text-[#0B7A4B]',
                designed: 'bg-inverse text-on-inverse',
                prototyped: 'bg-sunk text-body-strong',
                building: 'bg-sunk text-muted',
                next: 'bg-transparent text-muted ring-1 ring-rule-strong',
                future: 'bg-transparent text-faint ring-1 ring-rule'
            };
            const labels = {
                live: 'Live',
                designed: 'Designed',
                prototyped: 'Prototyped',
                building: 'In development',
                next: 'Next',
                future: 'Future'
            };
            return (
                <span className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-semibold ${styles[kind]}`}>
                    {kind === 'live' && <span className="w-1.5 h-1.5 rounded-full bg-[#30B566] motion-safe:animate-pulse"></span>}
                    {labels[kind]}
                </span>
            );
        };

        // Every image slot on the page. Dashed edge so a placeholder is never
        // mistaken for a finished frame; the art direction stays on screen so
        // there's no separate list to cross-reference while shooting.
        const StudySlot = ({ id, title, note, ratio = '16 / 9', className = '' }) => (
            <Reveal>
                <figure className={`m-0 ${className}`}>
                    <div
                        className="w-full bg-sunk rounded-[20px] border border-dashed border-rule-strong flex items-center justify-center"
                        style={{ aspectRatio: ratio }}
                    >
                        <div className="text-center px-6 py-8 max-w-md">
                            <span className="block font-mono text-[10px] uppercase tracking-[0.3em] text-muted mb-3">{id}</span>
                            <span className="block text-lg md:text-xl font-bold tracking-tight text-ink mb-2">{title}</span>
                            {note && <span className="block font-mono text-[11px] leading-relaxed text-muted">{note}</span>}
                        </div>
                    </div>
                </figure>
            </Reveal>
        );

        // Renders a real button once the URL exists, and an honest placeholder
        // until then.
        const StudyLink = ({ href, label, hint, secondary = false }) => {
            if (!href) {
                return (
                    <div className="inline-flex flex-col gap-1 rounded-2xl border border-dashed border-rule-strong bg-sunk px-6 py-4">
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Link: add URL in EWAVE_LINKS</span>
                        <span className="text-sm font-bold tracking-tight text-ink">{label}</span>
                    </div>
                );
            }
            return (
                <div className="inline-flex flex-col gap-2">
                    <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={secondary
                            ? "pill-btn pill-btn-ghost focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focusring"
                            : "pill-btn pill-btn-solid focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focusring"}
                    >
                        {label} <ArrowUpRight size={16} />
                    </a>
                    {hint && <span className="text-[13px] text-muted pl-2">{hint}</span>}
                </div>
            );
        };

        const StudyP = ({ children, className = '' }) => (
            <p className={`text-lg md:text-xl text-body-strong leading-relaxed ${className}`}>{children}</p>
        );

        // Status chips double as navigation: the page is long, and a reader
        // who wants the live beta shouldn't have to scroll past everything
        // else to reach it. A button, not a div, so it's keyboard-reachable
        // and announces itself correctly. ArrowDownRight is the same mark the
        // sidebar uses for "jumps somewhere on this page".
        const StudyJump = ({ to, children }) => {
            const jump = () => {
                const el = document.getElementById(to);
                if (!el) return;
                const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
            };

            return (
                <button
                    onClick={jump}
                    className="group chip hover:!text-ink hover:!shadow-[0_0_0_1px_var(--rule-strong)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focusring transition-shadow"
                >
                    {children}
                    <ArrowDownRight size={11} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
            );
        };

        // The page's raised voice. Same two-tone treatment as the homepage
        // headline, used only where the writing genuinely lands a principle.
        const StudyStatement = ({ children, className = '' }) => (
            <Reveal>
                <p className={`text-2xl md:text-4xl font-bold tracking-tighter leading-[1.15] text-ink ${className}`}>
                    {children}
                </p>
            </Reveal>
        );

        const StudyBullets = ({ items }) => (
            <ul className="space-y-4">
                {items.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-lg text-body-strong leading-relaxed">
                        <div className="w-2 h-2 rounded-full mt-[11px] shrink-0" style={{ background: 'var(--tone, var(--ink))' }}></div>
                        <span>{item}</span>
                    </li>
                ))}
            </ul>
        );

        const StudyMetrics = ({ items, className = '' }) => (
            <Reveal>
                {/* Four metrics sit 4-across so the row never ends in an orphan;
                    anything else falls back to thirds. Each one is its own card. */}
                <div className={`grid grid-cols-2 ${items.length % 4 === 0 ? 'md:grid-cols-4' : 'md:grid-cols-3'} gap-3 ${className}`}>
                    {items.map((m) => (
                        <div key={m.label} className="card p-5 md:p-6">
                            <div className="text-3xl md:text-[44px] font-medium tracking-[-0.04em] leading-none text-ink tabular-nums">{m.val}</div>
                            <div className="text-[13px] text-muted mt-3 leading-snug">{m.label}</div>
                            {m.note && <div className="font-mono text-[11px] text-faint mt-1">{m.note}</div>}
                        </div>
                    ))}
                </div>
            </Reveal>
        );

        // ============================================================
        // EWAVE — one case study, two lengths
        // /work/ewave       short, image-led, complete on its own
        // /work/ewave/full  the reasoning behind each decision
        //
        // Both read from EWAVE below. Numbers, status and links live in
        // exactly one place so the two versions can never disagree.
        // ============================================================

        const EWAVE = {
            standfirst: 'Sole Product Designer. I rebuilt a stablecoin product from the ground up and shipped it to real users.',
            role: 'Sole Product Designer',
            period: 'Mid-2025 to now',
            team: 'Lean founding team',
            disciplines: 'Product strategy · UX/UI · Brand application · Design system · Website · Web app · Mobile',

            links: {
                website: 'https://www.useewave.com/',
                beta: 'https://beta.useewave.com/'
            },

            // The four the short version leads with.
            headline: [
                { val: '1,000+', label: 'Transactions' },
                { val: '200+', label: 'Users' },
                { val: '85%', label: 'Returning' },
                { val: '$100K+', label: 'Processed' }
            ],

            // The full table the long version shows.
            metrics: [
                { val: '1,000+', label: 'Transactions' },
                { val: '200+', label: 'Users' },
                { val: '2-3 mo', label: 'Since launch' },
                { val: '$100K+', label: 'Processed' },
                { val: '85%', label: 'Returning users' },
                { val: '<30s', label: 'To a completed transaction' }
            ],

            status: {
                live: ['Website', 'Beta'],
                building: ['Web app', 'Mobile app', 'Risk based verification', 'Beneficiaries', 'Tiered KYC'],
                future: ['Multi currency fiat wallets', 'Cards', 'Yield']
            },

            // Image manifest. `file` is a base path with no extension: the
            // component asks for .webp first and falls back to .jpg. Leave it
            // null and a labelled placeholder renders at the right aspect
            // ratio, so dropping files in later shifts nothing on the page.
            images: {
                hero: {
                    file: '/assets/ewave/hero', ratio: '3 / 2', title: 'Hero',
                    alt: 'Ewave shown across its surfaces: the beta, the mobile app and the website.'
                },
                betaMain: {
                    file: '/assets/ewave/beta-main', ratio: '1448 / 1086', title: 'The beta, full width',
                    alt: 'The Ewave beta on a laptop and a phone: a headline reading “Exchange your stablecoins to fiat in 10 seconds with zero hassle”, above a you-send and you-receive form with token and currency pickers.'
                },
                lockedRate: {
                    file: '/assets/ewave/locked-rate', ratio: '1536 / 1024', title: 'Locked rate',
                    alt: 'The beta exchange screen with an amount entered, showing the locked naira rate and the countdown timer before it refreshes.'
                },
                bankSelection: {
                    file: '/assets/ewave/bank-selection', ratio: '1536 / 1024', title: 'Bank selection',
                    alt: 'The bank picker in the Ewave beta, and the account number field resolving to the recipient’s name before anything is sent.'
                },
                receipt: {
                    file: '/assets/ewave/receipt', ratio: '1536 / 1024', title: 'Receipt',
                    alt: 'A completed Ewave transaction receipt showing amount sent, amount received, address, recipient, reference, status and time to arrive.'
                },
                tokenNetwork: {
                    kind: 'carousel', ratio: '320 / 227', title: 'Token and network',
                    alt: 'The Ewave token and network picker, one frame per supported chain',
                    slides: [1, 2, 3, 4, 5].map((n) => `/assets/ewave/token-network-${n}`)
                },
                processing: {
                    file: '/assets/ewave/processing', ratio: '3 / 2', title: 'Processing state',
                    alt: 'The Ewave beta waiting screen while a transaction is being processed.'
                },
                // Image 09 is <EwaveImpact>, set in the page, so it has no slot here.
                dashboard: {
                    file: '/assets/ewave/dashboard', ratio: '1536 / 1024', title: 'Dashboard, full width',
                    alt: 'The Ewave web app dashboard: total balance in dollars with the naira equivalent beneath, quick actions, wallets and recent transactions.'
                },
                // Animated. sharp writes an animated WebP; the JPG fallback is
                // the first frame, so the story still reads if WebP fails.
                verification: {
                    file: '/assets/ewave/verification', ratio: '3706 / 2160', title: 'Verification',
                    alt: 'The Ewave KYC sequence playing through, with Skip for now available at each step and the verification prompt remaining on the dashboard afterwards.'
                },
                bills: {
                    file: '/assets/ewave/bills', ratio: '3706 / 2160', title: 'Bills',
                    alt: 'Paying a bill in Ewave: choosing a service, entering a naira amount, reviewing it with both the naira and dollar figures shown, then confirming with a PIN.'
                },
                paymentLinks: {
                    kind: 'carousel', ratio: '169 / 120', title: 'Payment links',
                    clips: [1, 2, 3].map((n) => ({ file: `/assets/ewave/payment-links-${n}` }))
                },
                mobileHome: {
                    file: '/assets/ewave/mobile-home', ratio: '1536 / 1024', title: 'Mobile home, large',
                    alt: 'Three Ewave phone screens: receiving USDC with the network stated above the QR code, the home screen with a dual currency balance and send, receive, pay and transfer actions, and the wallets list.'
                },
                onboarding: {
                    kind: 'video', file: '/assets/ewave/onboarding',
                    poster: '/assets/ewave/onboarding-poster',
                    ratio: '36 / 19', title: 'Onboarding'
                },
                // Typographic, not a screenshot: the three stages set as three
                // columns of type, ink weight falling left to right so the
                // progression from shipped to planned is visible at a glance.
                currentState: {
                    file: '/assets/ewave/current-state', ratio: '1600 / 820', title: 'Current state',
                    alt: 'Three columns of type. Live: website and beta. In development: web app, mobile app, risk based verification, beneficiaries and tiered KYC. Future: multi currency fiat wallets, cards and yield.'
                },
                // Composites. Both versions use these: three phone screens in one
                // frame says what three separate slots used to.
                sendAndInternational: {
                    file: '/assets/ewave/send-international', ratio: '1448 / 1086', title: 'Send and international transfer',
                    alt: 'Three Ewave phone screens: choosing between sending to an Ewave user, a crypto wallet, your own wallet or internationally; transferring between wallets; and an international transfer with destination country and purpose of transfer.'
                },
                networkAndReview: {
                    file: '/assets/ewave/network-review', ratio: '1448 / 1086', title: 'Network selection and review',
                    alt: 'Three Ewave phone screens: choosing asset and network before the address and amount with a warning that the wrong network means lost funds, the review transfer screen restating the network, and the send money screen.'
                }
            }
        };

        // The labelled dashed box every media slot falls back to: no file yet,
        // or the file failed to load. Keeps the art direction on screen.
        const StudySlotFallback = ({ label, note }) => (
            <div className="w-full h-full flex items-center justify-center">
                <div className="text-center px-6 py-8 max-w-md">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.3em] text-muted mb-3">{label}</span>
                    {note && <span className="block font-mono text-[11px] leading-relaxed text-muted">{note}</span>}
                </div>
            </div>
        );

        const StudyPicture = ({ file, alt, eager, onError, className = 'w-full h-full object-cover' }) => (
            <picture>
                <source srcSet={`${file}.webp`} type="image/webp" />
                <img
                    src={`${file}.jpg`}
                    alt={alt}
                    loading={eager ? 'eager' : 'lazy'}
                    decoding="async"
                    onError={onError}
                    className={className}
                />
            </picture>
        );

        // A slideshow, not a scroll region: one frame at a time so each screen
        // gets full width. Prev/next and the dots are real buttons; arrow keys
        // work when the strip has focus; the count is announced politely rather
        // than on every keystroke. Only the current frame and its neighbours
        // load, so a six-frame carousel doesn't cost six images up front.
        // Slides are either stills (`slides`, an array of base paths) or clips
        // (`clips`, an array of { file, poster }). Clips keep preload="none",
        // so an unvisited frame costs nothing.
        const StudyCarousel = ({ slides, clips, label, alt, ratio, eager }) => {
            const items = clips || slides;
            const [i, setI] = useState(0);
            const [failed, setFailed] = useState({});
            const count = items.length;

            const go = (next) => setI((prev) => (next + count) % count);

            const onKeyDown = (event) => {
                if (event.key === 'ArrowLeft') { event.preventDefault(); go(i - 1); }
                if (event.key === 'ArrowRight') { event.preventDefault(); go(i + 1); }
            };

            return (
                <div
                    role="group"
                    aria-roledescription="carousel"
                    aria-label={label}
                    onKeyDown={onKeyDown}
                    className="focus-within:outline focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-focusring"
                >
                    <div
                        className="w-full overflow-hidden bg-sunk border border-rule relative"
                        style={{ aspectRatio: ratio }}
                    >
                        <div
                            className="flex h-full transition-transform duration-500 ease-out motion-reduce:transition-none"
                            style={{ transform: `translateX(-${i * 100}%)` }}
                        >
                            {items.map((item, n) => {
                                const key = clips ? item.file : item;
                                return (
                                    <div key={key} className="w-full h-full shrink-0" aria-hidden={n !== i}>
                                        {clips ? (
                                            // Only the visible clip is mounted: a paused
                                            // <video> off-screen still holds a decoder.
                                            n === i ? (
                                                <StudyVideo
                                                    file={item.file}
                                                    poster={item.poster || item.file + '-poster'}
                                                    label={`${label}, ${n + 1} of ${count}`}
                                                    ratio={ratio}
                                                />
                                            ) : null
                                        ) : (
                                            /* Neighbours only: the rest stay empty until reached. */
                                            Math.abs(n - i) <= 1 && !failed[key] ? (
                                                <StudyPicture
                                                    file={key}
                                                    alt={`${alt}, ${n + 1} of ${count}`}
                                                    eager={eager && n === 0}
                                                    onError={() => setFailed((f) => ({ ...f, [key]: true }))}
                                                />
                                            ) : null
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 pt-4">
                        <div className="flex items-center gap-3">
                            <button
                                type="button"
                                onClick={() => go(i - 1)}
                                aria-label={`Previous, ${label}`}
                                className="w-10 h-10 border border-rule flex items-center justify-center text-ink hover:bg-inverse hover:text-on-inverse transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focusring"
                            >
                                <ArrowLeft size={16} />
                            </button>
                            <button
                                type="button"
                                onClick={() => go(i + 1)}
                                aria-label={`Next, ${label}`}
                                className="w-10 h-10 border border-rule flex items-center justify-center text-ink hover:bg-inverse hover:text-on-inverse transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focusring"
                            >
                                <ArrowRight size={16} />
                            </button>
                            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted tabular-nums ml-1" aria-live="polite">
                                {String(i + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
                            </span>
                        </div>

                        <div className="flex items-center gap-2">
                            {items.map((item, n) => (
                                <button
                                    key={clips ? item.file : item}
                                    type="button"
                                    onClick={() => setI(n)}
                                    aria-label={`Go to ${n + 1} of ${count}`}
                                    aria-current={n === i}
                                    className={`h-7 w-7 py-[12.5px] bg-clip-content transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focusring ${n === i ? 'bg-ink' : 'bg-rule hover:bg-faint'}`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            );
        };

        const PlayGlyph = () => <Play size={11} />;
        const PauseGlyph = () => <Pause size={11} />;

        // Click is the primary control, hover is an enhancement on top.
        //
        // The frame is a real <button>, so it works by tap, click, Enter and
        // Space alike, and a phone gets the same behaviour as a desktop rather
        // than a dead hover affordance. Hover preview is only wired up where
        // the device actually has a pointer: `(hover: hover)` is false on
        // touch, where a "hover" is really a stray tap.
        //
        // preload="none" means the file costs nothing until someone asks for
        // it, which is what keeps a page of videos from being heavy.
        // Three playback modes, one frame.
        //   'ambient'  hover or click to play. The default, used by Ewave.
        //   'auto'     starts itself, muted and looping. For a short loop that
        //              is doing the job of a screenshot. Still pausable, and
        //              it does not start under prefers-reduced-motion.
        //   'controls' native controls. For a film long enough that someone
        //              will want to scrub or stop it.
        const StudyVideo = ({ file, poster, label, ratio, mode = 'ambient' }) => {
            const ref = useRef(null);
            const [playing, setPlaying] = useState(false);
            const [pinned, setPinned] = useState(false);
            const [failed, setFailed] = useState(false);

            // Devices with a real pointer get hover preview; touch gets tap.
            const [canHover, setCanHover] = useState(
                () => typeof window !== 'undefined' &&
                    window.matchMedia('(hover: hover) and (pointer: fine)').matches
            );

            useEffect(() => {
                const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
                const onChange = () => setCanHover(mq.matches);
                if (mq.addEventListener) mq.addEventListener('change', onChange);
                else if (mq.addListener) mq.addListener(onChange);
                return () => {
                    if (mq.removeEventListener) mq.removeEventListener('change', onChange);
                    else if (mq.removeListener) mq.removeListener(onChange);
                };
            }, []);

            const reduced = () =>
                typeof window !== 'undefined' &&
                window.matchMedia('(prefers-reduced-motion: reduce)').matches;

            const play = () => {
                const el = ref.current;
                if (!el) return;
                const attempt = el.play();
                // Autoplay can still be refused; a rejected promise is not an error.
                if (attempt && attempt.catch) attempt.catch(() => { });
            };

            // Hover is a preview; a click is a commitment. So the click
            // toggles the *pinned* state, not raw playback: clicking something
            // that is only hover-previewing keeps it running rather than
            // stopping it, which is what happens if you toggle on `paused`.
            // Reaching for a video to play it and having it stop is the bug
            // this avoids. Clicking something genuinely pinned pauses it.
            const toggle = () => {
                const el = ref.current;
                if (!el) return;
                // An autoplaying loop is already running without being pinned,
                // so going by `pinned` would restart it instead of stopping
                // it. There, the element's own state is the honest answer.
                if (mode === 'auto') {
                    if (el.paused) { play(); setPinned(true); }
                    else { el.pause(); setPinned(false); }
                    return;
                }
                if (pinned) { el.pause(); setPinned(false); }
                else { play(); setPinned(true); }
            };

            // Hover preview belongs to ambient only. In auto mode the loop is
            // already playing, and pausing it when the pointer leaves would
            // stop the thing the reader came to look at.
            const onEnter = () => {
                if (mode !== 'ambient') return;
                if (canHover && !reduced() && !pinned) play();
            };
            const onLeave = () => {
                if (mode !== 'ambient') return;
                const el = ref.current;
                if (canHover && !pinned && el) el.pause();
            };

            // A film with its own controls is not a hover affordance: it is a
            // player. No wrapping button, so the native controls stay
            // reachable by keyboard and nothing intercepts the clicks.
            if (mode === 'controls' && !failed) {
                return (
                    <div
                        className="w-full overflow-hidden bg-sunk border border-rule"
                        style={{ aspectRatio: ratio }}
                    >
                        <video
                            ref={ref}
                            controls
                            playsInline
                            preload="metadata"
                            poster={`${poster}.jpg`}
                            aria-label={label}
                            onError={() => setFailed(true)}
                            className="w-full h-full object-cover"
                        >
                            <source src={`${file}.webm`} type="video/webm" />
                            <source src={`${file}.mp4`} type="video/mp4" />
                        </video>
                    </div>
                );
            }

            if (failed) {
                return (
                    <div
                        className="w-full overflow-hidden bg-sunk border border-dashed border-rule-strong"
                        style={{ aspectRatio: ratio }}
                    >
                        <StudySlotFallback label={label} note="Video could not be loaded." />
                    </div>
                );
            }

            const hint = playing
                ? (canHover ? 'Pause' : 'Tap to pause')
                : (canHover ? 'Hover or click to play' : 'Tap to play');

            return (
                <button
                    type="button"
                    onClick={toggle}
                    onMouseEnter={onEnter}
                    onMouseLeave={onLeave}
                    onFocus={onEnter}
                    onBlur={onLeave}
                    aria-label={`${playing ? 'Pause' : 'Play'} ${label}`}
                    className="block w-full relative overflow-hidden bg-sunk border border-rule focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focusring"
                    style={{ aspectRatio: ratio }}
                >
                    <video
                        ref={ref}
                        muted
                        loop
                        playsInline
                        autoPlay={mode === 'auto' && !reduced()}
                        preload={mode === 'auto' ? 'auto' : 'none'}
                        poster={`${poster}.jpg`}
                        onPlay={() => setPlaying(true)}
                        onPause={() => setPlaying(false)}
                        onError={() => setFailed(true)}
                        className="w-full h-full object-cover"
                    >
                        <source src={`${file}.webm`} type="video/webm" />
                        <source src={`${file}.mp4`} type="video/mp4" />
                    </video>

                    {/* Centre affordance while paused. Big enough to read as a
                        tap target on a phone, gone once it's running. */}
                    <span
                        aria-hidden="true"
                        className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${playing ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
                    >
                        <span className="flex items-center gap-3 glass px-5 py-3 text-[10px] font-mono uppercase tracking-[0.24em] text-ink [box-shadow:var(--shadow-control)]">
                            <PlayGlyph />
                            {canHover ? 'Hover or click to play' : 'Tap to play'}
                        </span>
                    </span>

                    {/* Once running, a persistent way to stop it. */}
                    <span
                        aria-hidden="true"
                        className={`absolute bottom-3 right-3 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] px-2.5 py-1.5 glass text-ink transition-opacity duration-300 ${playing ? 'opacity-100' : 'opacity-0'}`}
                    >
                        <PauseGlyph />
                        {hint}
                    </span>
                </button>
            );
        };

        const CompareGlyph = () => <ArrowsLeftRight size={18} />;

        // Before / after comparison.
        //
        // Both screenshots sit in the same box at the same scale, so the only
        // thing that changes is how much of the old one is revealed. Neither
        // image is transformed, filtered or cropped: the container carries the
        // assets' own aspect ratio, and the reveal is a clip-path, so what you
        // see is pixel-accurate to the source.
        //
        // The new UI is the base layer and the old one is clipped over it,
        // occupying the left. Dragging right therefore moves forward in time,
        // which is the story this is here to tell.
        //
        // Pointer events cover mouse, touch and pen through one path, and
        // touch-action: pan-y keeps vertical page scrolling working on a phone
        // while still giving us the horizontal drag.
        const StudyCompare = ({ before, after, beforeAlt, afterAlt, beforeLabel = 'Old', afterLabel = 'New', label, ratio }) => {
            const frameRef = useRef(null);
            const [pos, setPos] = useState(50);
            const [dragging, setDragging] = useState(false);

            const setFromClientX = (clientX) => {
                const el = frameRef.current;
                if (!el) return;
                const rect = el.getBoundingClientRect();
                if (!rect.width) return;
                setPos(Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100)));
            };

            const onPointerDown = (event) => {
                if (event.button !== undefined && event.button > 0) return;   // primary button only
                setDragging(true);
                if (event.currentTarget.setPointerCapture && event.pointerId != null) {
                    try { event.currentTarget.setPointerCapture(event.pointerId); } catch (e) { /* not fatal */ }
                }
                setFromClientX(event.clientX);
            };

            const onPointerMove = (event) => { if (dragging) setFromClientX(event.clientX); };

            const endDrag = () => setDragging(false);

            const nudge = (event) => {
                const step = event.shiftKey ? 10 : 2;
                if (event.key === 'ArrowLeft') { event.preventDefault(); setPos((p) => Math.max(0, p - step)); }
                else if (event.key === 'ArrowRight') { event.preventDefault(); setPos((p) => Math.min(100, p + step)); }
                else if (event.key === 'Home') { event.preventDefault(); setPos(0); }
                else if (event.key === 'End') { event.preventDefault(); setPos(100); }
            };

            const rounded = Math.round(pos);

            return (
                <div
                    ref={frameRef}
                    onPointerDown={onPointerDown}
                    onPointerMove={onPointerMove}
                    onPointerUp={endDrag}
                    onPointerCancel={endDrag}
                    className="relative w-full overflow-hidden bg-sunk border border-rule select-none"
                    style={{
                        aspectRatio: ratio,
                        touchAction: 'pan-y',
                        cursor: dragging ? 'grabbing' : 'ew-resize'
                    }}
                >
                    {/* Base layer: the redesign. */}
                    <picture>
                        <source srcSet={`${after}.webp`} type="image/webp" />
                        <img
                            src={`${after}.jpg`}
                            alt={afterAlt || `${label}, redesigned`}
                            draggable="false"
                            loading="lazy"
                            decoding="async"
                            className="absolute inset-0 w-full h-full object-cover"
                        />
                    </picture>

                    {/* The original, clipped to the left of the divider. */}
                    <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
                        <picture>
                            <source srcSet={`${before}.webp`} type="image/webp" />
                            <img
                                src={`${before}.jpg`}
                                alt={beforeAlt || `${label}, original`}
                                draggable="false"
                                loading="lazy"
                                decoding="async"
                                className="absolute inset-0 w-full h-full object-cover"
                            />
                        </picture>
                    </div>

                    {/* Labels fade out as their side runs out of room. */}
                    <span
                        aria-hidden="true"
                        className="absolute top-3 left-3 font-mono text-[9px] uppercase tracking-[0.24em] px-2 py-1 glass text-ink transition-opacity duration-200 pointer-events-none"
                        style={{ opacity: pos > 12 ? 1 : 0 }}
                    >
                        {beforeLabel}
                    </span>
                    <span
                        aria-hidden="true"
                        className="absolute top-3 right-3 font-mono text-[9px] uppercase tracking-[0.24em] px-2 py-1 glass text-ink transition-opacity duration-200 pointer-events-none"
                        style={{ opacity: pos < 88 ? 1 : 0 }}
                    >
                        {afterLabel}
                    </span>

                    <div
                        aria-hidden="true"
                        className="absolute inset-y-0 w-[2px] bg-surface pointer-events-none"
                        style={{ left: `${pos}%`, transform: 'translateX(-1px)', boxShadow: '0 0 0 1px rgba(17,17,17,0.12)' }}
                    />

                    <button
                        type="button"
                        role="slider"
                        aria-label={`Compare ${label}: drag to reveal the redesign`}
                        aria-orientation="horizontal"
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={rounded}
                        aria-valuetext={`${rounded}% original, ${100 - rounded}% redesigned`}
                        onKeyDown={nudge}
                        className="absolute top-1/2 w-11 h-11 -translate-x-1/2 -translate-y-1/2 rounded-full bg-surface border border-rule [box-shadow:var(--shadow-control)] flex items-center justify-center text-ink cursor-ew-resize focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focusring"
                        style={{ left: `${pos}%` }}
                    >
                        <CompareGlyph />
                    </button>
                </div>
            );
        };

        // One media slot bound to a case study's manifest. Explicit aspect ratio
        // on every container means the layout is final before anything loads, so
        // nothing shifts. An entry is a still by default, or `kind: 'carousel'`
        // / `kind: 'video'`. A missing or broken source falls back to the
        // labelled placeholder rather than a broken-image icon.
        //
        // `caption` is copy, not alt text: it carries the argument in the short
        // versions, so it renders whether or not the media exists yet.
        // `prefix` names the caption series. Ewave and MindWell count images;
        // Aurevia counts Figma frames, so its captions read "Frame 07: …".
        // `title` overrides the manifest name for this one use. The same frame
        // is sometimes named differently in the short and full versions, and
        // each page should caption it the way its own copy does.
        // `prefix` can also be overridden per use: Aurevia counts its stills
        // as frames and its two films as a separate series, the way the copy
        // numbers them.
        const makeStudyMedia = (manifest, defaultPrefix = 'Image') => ({ name, index, eager = false, caption, title, prefix, className = '' }) => {
            const shot = manifest[name];
            const [failed, setFailed] = useState(false);
            if (!shot) return null;

            const kind = shot.kind || 'image';
            const hasMedia =
                (kind === 'image' && shot.file && !failed) ||
                (kind === 'carousel' && ((shot.slides && shot.slides.length) || (shot.clips && shot.clips.length))) ||
                (kind === 'video' && shot.file) ||
                (kind === 'compare' && shot.before && shot.after);

            // The affordance belongs with the label rather than as extra chrome
            // stacked around the frame.
            const hint = hasMedia && kind === 'compare' ? ' · Drag to compare' : '';
            const label = `${prefix || defaultPrefix} ${String(index).padStart(2, '0')}: ${title || shot.title}${hint}`;

            return (
                <Reveal>
                    <figure className={`m-0 ${className}`}>
                        {kind === 'carousel' && hasMedia ? (
                            <StudyCarousel
                                slides={shot.slides}
                                clips={shot.clips}
                                label={shot.title}
                                alt={shot.alt || shot.title}
                                ratio={shot.ratio}
                                eager={eager}
                            />
                        ) : kind === 'compare' && hasMedia ? (
                            <StudyCompare
                                before={shot.before}
                                after={shot.after}
                                beforeAlt={shot.beforeAlt}
                                afterAlt={shot.afterAlt}
                                beforeLabel={shot.beforeLabel}
                                afterLabel={shot.afterLabel}
                                label={shot.title}
                                ratio={shot.ratio}
                            />
                        ) : kind === 'video' && hasMedia ? (
                            <StudyVideo
                                file={shot.file}
                                poster={shot.poster || shot.file + '-poster'}
                                label={shot.title}
                                ratio={shot.ratio}
                                mode={shot.mode}
                            />
                        ) : (
                            <div
                                className={`w-full overflow-hidden bg-sunk ${hasMedia ? 'border border-rule' : 'border border-dashed border-rule-strong'}`}
                                style={{ aspectRatio: shot.ratio }}
                            >
                                {hasMedia ? (
                                    <StudyPicture
                                        file={shot.file}
                                        alt={shot.alt || shot.title}
                                        eager={eager}
                                        onError={() => setFailed(true)}
                                    />
                                ) : (
                                    <StudySlotFallback label={label} note={shot.note} />
                                )}
                            </div>
                        )}

                        {(caption || hasMedia) && (
                            <figcaption className="pt-4">
                                {caption && (
                                    <span className="block text-base md:text-lg text-ink leading-relaxed max-w-2xl">
                                        {caption}
                                    </span>
                                )}
                                {hasMedia && (
                                    <span className={`block font-mono text-[10px] uppercase tracking-[0.18em] text-muted ${caption ? 'mt-3' : ''}`}>
                                        {label}
                                    </span>
                                )}
                            </figcaption>
                        )}
                    </figure>
                </Reveal>
            );
        };

        const EwaveImage = makeStudyMedia(EWAVE.images);

        // Image 09. The brief asks for typography only, big numbers, and a
        // deliberate pause in the scroll — so this is set in the page rather
        // than exported as a graphic, and inverted to #111. That ink is
        // already the site's second ground (contact, next project), so the
        // slab reads as part of the system rather than a new idea, and it is
        // the one moment in a long light page where the scroll stops.
        //
        // Hierarchy is the argument: the money figure is the headline, the
        // supporting numbers sit under a hairline grid, and the ratio gets the
        // last word because it is the only one that proves retention.
        const EwaveImpact = () => {
            const lead = EWAVE.metrics.find((m) => m.label === 'Processed');
            const since = EWAVE.metrics.find((m) => m.label === 'Since launch');
            const rest = EWAVE.metrics.filter((m) => m !== lead && m !== since);

            return (
                <Reveal>
                    <figure className="m-0">
                        <div data-surface="inverse" className="bg-panel text-ink px-6 py-14 md:px-14 md:py-20">
                            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-rule pb-6">
                                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted">// Impact</span>
                                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted">
                                    Live beta · {since.val}
                                </span>
                            </div>

                            {/* The headline figure. */}
                            <div className="pt-12 md:pt-16">
                                <Masked>
                                    <span className="block text-7xl md:text-[9rem] font-bold tracking-tighter leading-[0.82] tabular-nums">
                                        {lead.val}
                                    </span>
                                </Masked>
                                <div className="mt-6 flex flex-wrap items-baseline gap-x-5 gap-y-1">
                                    <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-faint">{lead.label}</span>
                                    <span className="font-mono text-[11px] text-body">{lead.note}</span>
                                </div>
                            </div>

                            {/* Everything else, subordinate but not small. */}
                            <div className="mt-14 md:mt-20 grid grid-cols-2 md:grid-cols-4 border-t border-l border-rule">
                                {rest.map((m) => (
                                    <div key={m.label} className="border-r border-b border-rule px-5 py-7 md:px-6 md:py-9">
                                        <span className="block text-3xl md:text-5xl font-bold tracking-tighter tabular-nums leading-none">
                                            {m.val}
                                        </span>
                                        <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-muted mt-4 leading-relaxed">
                                            {m.label}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <p className="mt-14 md:mt-16 text-xl md:text-3xl font-bold tracking-tighter leading-[1.2] max-w-2xl">
                                Roughly five transactions per user.{' '}
                                <span className="text-muted">People are not trying it once.</span>
                            </p>
                        </div>
                        <figcaption className="pt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                            Image 08: Impact
                        </figcaption>
                    </figure>
                </Reveal>
            );
        };

        // Persistent in the sticky header, so the way back from the full
        // version never requires scrolling. Real anchors, so middle-click and
        // "copy link address" behave.
        const EwaveVersionSwitch = ({ variant, variantHref, onSwitch }) => (
            <div className="flex items-center rounded-full bg-sunk p-1" role="group" aria-label="Case study length">
                {[['short', 'Short'], ['full', 'Full']].map(([value, label]) => {
                    const active = variant === value;
                    return (
                        <a
                            key={value}
                            href={variantHref(value)}
                            aria-current={active ? 'page' : undefined}
                            onClick={(event) => {
                                if (event.metaKey || event.ctrlKey || event.shiftKey || event.button === 1) return;
                                event.preventDefault();
                                if (!active) onSwitch(value);
                            }}
                            className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focusring ${active ? 'bg-surface text-ink [box-shadow:var(--shadow-control)]' : 'text-muted hover:text-ink'}`}
                        >
                            {label}
                        </a>
                    );
                })}
            </div>
        );

        const EwaveStatusRow = ({ items, kind }) => (
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <StudyStatus kind={kind} />
                <span className="text-base md:text-lg text-body-strong">{items.join(' · ')}</span>
            </div>
        );

        // ---------------------------------------------------------------
        // SHORT — the landing state. Complete on its own, image-led.
        // ---------------------------------------------------------------
        const EwaveShort = ({ onReadFull, fullHref }) => (
            <div>
                <header className="px-6 md:px-12 py-16 md:py-24">
                    <div className="max-w-5xl mx-auto">
                        <div className="max-w-3xl">
                            <Masked>
                                <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-8 text-ink leading-[0.9]">
                                    Ewave
                                </h1>
                            </Masked>
                            <Reveal delay={100}>
                                <p className="text-xl md:text-2xl text-body leading-relaxed">
                                    {EWAVE.standfirst}
                                </p>
                            </Reveal>
                        </div>

                        <Reveal delay={150}>
                            <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                                {EWAVE.role} · {EWAVE.period} · {EWAVE.team}
                            </p>
                            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted leading-loose max-w-3xl">
                                {EWAVE.disciplines}
                            </p>
                        </Reveal>
                    </div>
                </header>

                <div className="px-6 md:px-12 mb-16 md:mb-24">
                    <div className="max-w-5xl mx-auto">
                        <EwaveImage name="hero" index={1} eager />
                    </div>
                </div>

                {/* The numbers, before anything else asks for attention. */}
                <section className="px-6 md:px-12 pb-16 md:pb-24 border-b border-rule">
                    <div className="max-w-5xl mx-auto">
                        <StudyMetrics items={EWAVE.headline} />
                        <Reveal>
                            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                                Over 2-3 months of live beta. Roughly five transactions per user.
                            </p>
                        </Reveal>
                    </div>
                </section>

                <section className="px-6 md:px-12 py-16 md:py-24 bg-surface border-b border-rule">
                    <div className="max-w-5xl mx-auto">
                        <ChapterMark n="·" title="What I did" className="mb-10" />
                        <div className="max-w-3xl space-y-6">
                            <Reveal>
                                <StudyP>
                                    Ewave helps Africans turn stablecoins into money they can actually use. I joined as the only
                                    designer and rebuilt the product end to end: flows, interaction design, design system, and all
                                    three surfaces.
                                </StudyP>
                            </Reveal>
                            <Reveal delay={80}>
                                <StudyP>The beta shipped first, and it is live now.</StudyP>
                            </Reveal>
                        </div>
                    </div>
                </section>

                {/* --- The beta --- */}
                <section data-section="beta" className="study-anchor px-6 md:px-12 py-16 md:py-24 border-b border-rule">
                    <div className="max-w-5xl mx-auto">
                        <Reveal>
                            <div className="flex flex-wrap items-baseline justify-between gap-4 border-t border-ink pt-6 mb-8">
                                <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-ink">
                                    The beta asks for nothing
                                </h2>
                                <StudyStatus kind="live" />
                            </div>
                        </Reveal>

                        <div className="max-w-3xl space-y-6">
                            <Reveal>
                                <StudyP>
                                    No account. No signup. No KYC under the stated limit. Pick your token and network, enter an
                                    amount, choose your bank, send from the wallet you already have. The naira lands in about ten
                                    seconds.
                                </StudyP>
                            </Reveal>
                            <Reveal delay={80}>
                                <StudyP>
                                    I cut the four steps every off-ramp normally requires, because each one is a place people leave.
                                </StudyP>
                            </Reveal>
                        </div>

                        <div className="mt-12">
                            <EwaveImage name="betaMain" index={2} />
                        </div>

                        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
                            <div>
                                <Reveal>
                                    <p className="text-lg md:text-xl text-ink font-semibold tracking-tight mb-3">
                                        The rate locks, and you can watch the timer.
                                    </p>
                                    <StudyP>No estimate that drifts while you find your account number.</StudyP>
                                </Reveal>
                                <div className="mt-6">
                                    <EwaveImage name="lockedRate" index={3} />
                                </div>
                            </div>
                            <div>
                                <Reveal>
                                    <p className="text-lg md:text-xl text-ink font-semibold tracking-tight mb-3">
                                        The bank account resolves to a name.
                                    </p>
                                    <StudyP>The last thing you check is a person, not digits.</StudyP>
                                </Reveal>
                                <div className="mt-6">
                                    <EwaveImage name="bankSelection" index={4} />
                                </div>
                            </div>
                        </div>

                        <div className="mt-16 max-w-3xl">
                            <Reveal>
                                <p className="text-lg md:text-xl text-ink font-semibold tracking-tight mb-3">
                                    The receipt is the record.
                                </p>
                                <StudyP>Complete and downloadable, because there is no account to store history in.</StudyP>
                            </Reveal>
                        </div>
                        <div className="mt-8">
                            <EwaveImage name="receipt" index={5} />
                        </div>

                        <div className="mt-10">
                            <StudyLink href={EWAVE.links.beta} label="Open the live beta" hint="No account needed." />
                        </div>
                    </div>
                </section>

                {/* --- The account product --- */}
                <section data-section="account" className="study-anchor px-6 md:px-12 py-16 md:py-24 bg-surface border-b border-rule">
                    <div className="max-w-5xl mx-auto">
                        <Reveal>
                            <div className="flex flex-wrap items-baseline justify-between gap-4 border-t border-ink pt-6 mb-8">
                                <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-ink">
                                    Then the product it becomes
                                </h2>
                                <StudyStatus kind="building" />
                            </div>
                        </Reveal>

                        <div className="max-w-3xl">
                            <Reveal>
                                <StudyP>
                                    An account, a balance, bills, payment links, transfers across Africa. To offer that I had to ask
                                    for identity, credentials and custody, which are exactly the things the beta was built to avoid.
                                </StudyP>
                            </Reveal>
                        </div>

                        <div className="mt-12 space-y-10">
                            <EwaveImage name="dashboard" index={6} />
                            <EwaveImage name="mobileHome" index={7} />
                        </div>

                        <div className="mt-16 max-w-3xl">
                            <Reveal>
                                <p className="text-lg md:text-xl text-ink font-semibold tracking-tight mb-3">
                                    Verification you can start without.
                                </p>
                                <StudyP>
                                    An unverified account cannot move money, by law. But people reach that step without their
                                    documents to hand. I added Skip for now, so you get the account and finish verifying when you can.
                                </StudyP>
                            </Reveal>
                        </div>
                        <div className="mt-8">
                            <EwaveImage name="verification" index={8} />
                        </div>

                        <div className="mt-16 max-w-3xl">
                            <Reveal>
                                <p className="text-lg md:text-xl text-ink font-semibold tracking-tight mb-3">
                                    Bills priced in naira, paid from a dollar balance.
                                </p>
                                <StudyP>
                                    ₦2,000 of airtime should not require selling dollars first, waiting, then buying. The conversion
                                    happens underneath. Both figures show before you confirm.
                                </StudyP>
                            </Reveal>
                        </div>
                        <div className="mt-8">
                            <EwaveImage name="bills" index={9} />
                        </div>

                        <div data-section="mobile" className="study-anchor mt-16 max-w-3xl">
                            <Reveal>
                                <p className="text-lg md:text-xl text-ink font-semibold tracking-tight mb-3">
                                    Mobile designed independently, not shrunk from desktop.
                                </p>
                                <StudyP>
                                    It is the primary surface here, so I rebuilt the hierarchy around how often people do things
                                    rather than inheriting a layout built for a laptop.
                                </StudyP>
                            </Reveal>
                        </div>
                        <div className="mt-8">
                            <EwaveImage name="sendAndInternational" index={10} />
                        </div>
                    </div>
                </section>

                {/* --- Network selection --- */}
                <section data-section="network" className="study-anchor px-6 md:px-12 py-16 md:py-24 border-b border-rule">
                    <div className="max-w-5xl mx-auto">
                        <Reveal>
                            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-ink border-t border-ink pt-6 mb-8">
                                Where I deliberately made it harder
                            </h2>
                        </Reveal>

                        <div className="max-w-3xl space-y-6">
                            <Reveal>
                                <StudyP>
                                    Send USDC on the wrong network and the money is gone. No reversal, no recovery.
                                </StudyP>
                            </Reveal>
                            <Reveal delay={80}>
                                <StudyP>
                                    That is the one place simplifying is a liability. So asset and network come before the address and
                                    amount, and the network is repeated on the review screen instead of being treated as settled. If
                                    someone catches their own mistake, it happens there.
                                </StudyP>
                            </Reveal>
                        </div>

                        <div className="mt-12">
                            <EwaveImage name="networkAndReview" index={11} />
                        </div>

                        <div className="mt-14 max-w-4xl border-t border-ink pt-10">
                            <StudyStatement>
                                Absorb every complexity{' '}
                                <span className="text-faint">except the ones a user cannot recover from.</span>
                            </StudyStatement>
                        </div>
                    </div>
                </section>

                {/* --- Status --- */}
                <section data-section="status" className="study-anchor px-6 md:px-12 py-16 md:py-24 bg-surface border-b border-rule">
                    <div className="max-w-5xl mx-auto">
                        <ChapterMark n="·" title="Status" className="mb-10" />
                        <div className="space-y-5 max-w-3xl">
                            <Reveal><EwaveStatusRow kind="live" items={EWAVE.status.live} /></Reveal>
                            <Reveal delay={80}><EwaveStatusRow kind="building" items={EWAVE.status.building} /></Reveal>
                            <Reveal delay={160}><EwaveStatusRow kind="future" items={EWAVE.status.future} /></Reveal>
                        </div>

                        <div className="mt-12">
                            <EwaveImage name="currentState" index={12} />
                        </div>

                        <Reveal>
                            <div className="mt-12 flex flex-col sm:flex-row gap-6">
                                <StudyLink href={EWAVE.links.website} label="Visit the live website" />
                                <StudyLink href={EWAVE.links.beta} label="Open the live beta" />
                            </div>
                        </Reveal>
                    </div>
                </section>

                {/* The doorway to the long version. */}
                <section className="px-6 md:px-12 py-16 md:py-24 border-b border-rule">
                    <div className="max-w-5xl mx-auto">
                        <a
                            href={fullHref}
                            onClick={(event) => {
                                if (event.metaKey || event.ctrlKey || event.shiftKey || event.button === 1) return;
                                event.preventDefault();
                                onReadFull();
                            }}
                            className="group block border-t border-ink pt-8 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focusring"
                        >
                            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted block mb-5">
                                // Keep reading
                            </span>
                            <div className="flex items-start justify-between gap-8">
                                <div className="max-w-2xl">
                                    <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-ink mb-4 group-hover:text-body transition-colors">
                                        Read the full case study
                                    </h2>
                                    <p className="text-lg text-body leading-relaxed">
                                        The reasoning behind each decision, what the beta taught us, and how the three surfaces hold
                                        together.
                                    </p>
                                </div>
                                <div className="w-12 h-12 shrink-0 border border-rule flex items-center justify-center group-hover:bg-inverse group-hover:text-on-inverse transition-colors">
                                    <ArrowRight size={20} />
                                </div>
                            </div>
                        </a>
                    </div>
                </section>
            </div>
        );

        // ---------------------------------------------------------------
        // FULL — the reasoning. Same data, same visual language.
        // ---------------------------------------------------------------
        const EwaveFull = ({ onReadShort, shortHref }) => (
            <div>
                <header className="px-6 md:px-12 py-16 md:py-24">
                    <div className="max-w-5xl mx-auto">
                        <div className="max-w-3xl">
                            <Masked>
                                <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-8 text-ink leading-[0.9]">
                                    Ewave
                                </h1>
                            </Masked>
                            <Reveal delay={100}>
                                <p className="text-xl md:text-2xl text-body leading-relaxed">{EWAVE.standfirst}</p>
                            </Reveal>
                        </div>

                        <div className="mt-16 border-t border-b border-rule py-8">
                            <Reveal delay={100}>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                                    <div>
                                        <span className="font-mono text-[10px] uppercase tracking-widest text-muted block mb-2">Role</span>
                                        <span className="font-medium text-sm md:text-base">{EWAVE.role}</span>
                                    </div>
                                    <div>
                                        <span className="font-mono text-[10px] uppercase tracking-widest text-muted block mb-2">Period</span>
                                        <span className="font-medium text-sm md:text-base">{EWAVE.period}</span>
                                    </div>
                                    <div>
                                        <span className="font-mono text-[10px] uppercase tracking-widest text-muted block mb-2">Client</span>
                                        <span className="font-medium text-sm md:text-base">Ewave Finance</span>
                                    </div>
                                    <div>
                                        <span className="font-mono text-[10px] uppercase tracking-widest text-muted block mb-2">Team</span>
                                        <span className="font-medium text-sm md:text-base">{EWAVE.team}</span>
                                    </div>
                                </div>
                            </Reveal>
                        </div>

                        <Reveal delay={150}>
                            <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.18em] text-muted leading-loose max-w-3xl">
                                {EWAVE.disciplines}
                            </p>
                        </Reveal>

                        <StudyMetrics items={EWAVE.metrics} className="mt-12" />

                        <Reveal delay={100}>
                            <div className="mt-14 border-t border-ink pt-8 max-w-3xl">
                                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted block mb-5">// The short version</span>
                                <p className="text-xl md:text-2xl text-ink leading-relaxed">
                                    I joined Ewave in mid-2025 as the only designer. I designed a beta that asks for nothing: no
                                    account, no signup, no KYC under the stated limit. It shipped, and in under three months 200+
                                    users ran more than 1,000 transactions through it. Then I designed the product it becomes.
                                </p>
                            </div>
                        </Reveal>
                    </div>
                </header>

                <div className="px-6 md:px-12 mb-16 md:mb-24">
                    <div className="max-w-5xl mx-auto">
                        <EwaveImage name="hero" index={1} eager />
                    </div>
                </div>

                <section className="px-6 md:px-12 pb-16 md:pb-24 border-b border-rule">
                    <div className="max-w-3xl mx-auto">
                        <Reveal>
                            <div className="border border-rule bg-surface p-6 md:p-8">
                                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted block mb-3">On status</span>
                                <p className="text-base md:text-lg text-body-strong leading-relaxed">
                                    This covers work at four stages. Everything is labelled:{' '}
                                    <strong className="text-ink font-semibold">Live</strong>,{' '}
                                    <strong className="text-ink font-semibold">Designed</strong>,{' '}
                                    <strong className="text-ink font-semibold">In development</strong>,{' '}
                                    <strong className="text-ink font-semibold">Future</strong>.
                                </p>
                            </div>
                        </Reveal>
                    </div>
                </section>

                {/* 01 */}
                <section className="px-6 md:px-12 py-16 md:py-24 bg-surface border-b border-rule">
                    <div className="max-w-5xl mx-auto">
                        <ChapterMark n="01" title="The problem I was designing for" className="mb-12" />
                        <div className="max-w-3xl space-y-6">
                            <Reveal>
                                <StudyP>
                                    Stablecoins solved storage for a lot of Africans. If you get paid from abroad, or you want to
                                    protect savings from a moving naira, you can hold dollars without a dollar account.
                                </StudyP>
                            </Reveal>
                            <Reveal delay={80}>
                                <StudyP>
                                    Spending is the hard part. The dollars sit in a wallet. Getting them into a bank account, or into
                                    airtime, or to family in Nairobi, takes long enough that most people never bother.
                                </StudyP>
                            </Reveal>
                            <Reveal delay={160}>
                                <StudyP>
                                    I was designing the bridge. Everything that makes crypto work (networks, addresses, tokens,
                                    irreversibility) is invisible to that goal and dangerous to the user. But hiding all of it is not
                                    an option either, because financial products earn trust by being readable.
                                </StudyP>
                            </Reveal>
                        </div>

                        <div className="mt-14 max-w-4xl border-t border-ink pt-10">
                            <StudyStatement>
                                How much of the machinery does someone need to see to trust the outcome,{' '}
                                <span className="text-faint">and how much is just in the way?</span>
                            </StudyStatement>
                        </div>
                    </div>
                </section>

                {/* 02 */}
                <section className="px-6 md:px-12 py-16 md:py-24 border-b border-rule">
                    <div className="max-w-5xl mx-auto">
                        <ChapterMark n="02" title="What I owned" className="mb-12" />
                        <div className="max-w-3xl space-y-6">
                            <Reveal>
                                <StudyP>
                                    Sole Product Designer. I worked directly with the founder, a frontend developer and a backend
                                    developer.
                                </StudyP>
                            </Reveal>
                            <Reveal delay={80}>
                                <StudyP>
                                    I owned the product end to end: structure, flows, interaction design, edge cases, the design
                                    system, and all three surfaces. The logo came from a graphic designer. Everything after that was
                                    mine, including colour, typography, hierarchy, and how the identity behaves under real numbers. I
                                    also worked with the frontend developer through implementation of the live website.
                                </StudyP>
                            </Reveal>
                        </div>
                    </div>
                </section>

                {/* 03 */}
                <section data-section="beta" className="study-anchor px-6 md:px-12 py-16 md:py-24 bg-surface border-b border-rule">
                    <div className="max-w-5xl mx-auto">
                        <ChapterMark n="03" title="What I designed first: a product that asks for nothing" className="mb-8" />
                        <Reveal>
                            <div className="mb-10"><StudyStatus kind="live" /></div>
                        </Reveal>

                        <div className="max-w-3xl space-y-6">
                            <Reveal>
                                <StudyP>
                                    The normal way to build an off-ramp is: create an account, verify your identity, fund a balance,
                                    withdraw. That is four commitments before a single naira moves. Every one of them is a place people
                                    leave.
                                </StudyP>
                            </Reveal>
                            <Reveal delay={80}>
                                <StudyP>I cut all four.</StudyP>
                            </Reveal>
                            <Reveal delay={160}>
                                <StudyP>
                                    The beta is one screen. What you send on top, what you receive below, your bank underneath. It is
                                    non-custodial, so you send from your own wallet and Ewave never holds your money. Under the stated
                                    limit there is no identity check at all.
                                </StudyP>
                            </Reveal>
                        </div>

                        <div className="mt-12">
                            <EwaveImage name="betaMain" index={2} />
                        </div>

                        <div className="mt-16 max-w-3xl">
                            <Reveal>
                                <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-ink mb-8">
                                    Three decisions carry that screen
                                </h3>
                            </Reveal>
                        </div>

                        <div className="max-w-3xl space-y-6">
                            <Reveal>
                                <StudyP>
                                    <strong className="text-ink font-semibold">I locked the rate and made the countdown visible.</strong>{' '}
                                    The naira figure is not an estimate that drifts while you find your account number. It holds, and
                                    you can see for how long. Rate ambiguity is the biggest source of doubt in any exchange product. A
                                    visible timer turns a worry into something you can watch.
                                </StudyP>
                            </Reveal>
                        </div>
                        <div className="mt-8">
                            <EwaveImage name="lockedRate" index={3} />
                        </div>

                        <div className="mt-14 max-w-3xl">
                            <Reveal>
                                <StudyP>
                                    <strong className="text-ink font-semibold">I made the bank account resolve to a name.</strong>{' '}
                                    You pick a bank, type the number, and the recipient's name appears before anything is sent. The
                                    last thing you check is a person, not a string of digits.
                                </StudyP>
                            </Reveal>
                        </div>
                        <div className="mt-8">
                            <EwaveImage name="bankSelection" index={4} />
                        </div>

                        <div className="mt-14 max-w-3xl">
                            <Reveal>
                                <StudyP>
                                    <strong className="text-ink font-semibold">I made the receipt complete.</strong> Sent, received,
                                    address, recipient, reference, status, time to arrive, downloadable. In a product with no account
                                    and no history, the receipt is the only record a user gets.
                                </StudyP>
                            </Reveal>
                        </div>
                        <div className="mt-8 space-y-10">
                            <EwaveImage name="receipt" index={5} />
                            <EwaveImage name="tokenNetwork" index={6} />
                            <EwaveImage name="processing" index={7} />
                        </div>

                        <div className="mt-12">
                            <StudyLink href={EWAVE.links.beta} label="Open the live beta" hint="Genuinely open. No account needed." />
                        </div>
                    </div>
                </section>

                {/* 04 */}
                <section className="px-6 md:px-12 py-16 md:py-24 border-b border-rule">
                    <div className="max-w-5xl mx-auto">
                        <ChapterMark n="04" title="What it proved" className="mb-12" />

                        <StudyMetrics items={EWAVE.metrics} />

                        <div className="max-w-3xl mt-14 space-y-6">
                            <Reveal>
                                <StudyP>
                                    The ratio matters more than the totals. That is roughly five transactions per user. People are not
                                    trying it once.
                                </StudyP>
                            </Reveal>
                            <Reveal delay={80}>
                                <StudyP>
                                    The speed figure also means something different here. There is no onboarding to be fast at. The
                                    first transaction is the first action.
                                </StudyP>
                            </Reveal>
                            <Reveal delay={160}>
                                <StudyP>
                                    Our beta users are not anonymous traffic. They are a community on WhatsApp and social channels that
                                    the team talks to directly. They report problems, ask for features, and are waiting on the next
                                    version. That is not formal research and I will not dress it up as research. But it is a tighter
                                    feedback loop than most products get, and it is what I am designing the account product against.
                                </StudyP>
                            </Reveal>
                        </div>

                        <div className="mt-14">
                            <EwaveImpact />
                        </div>
                    </div>
                </section>

                {/* 05 */}
                <section data-section="account" className="study-anchor px-6 md:px-12 py-16 md:py-24 bg-surface border-b border-rule">
                    <div className="max-w-5xl mx-auto">
                        <ChapterMark n="05" title="What I designed next: earning the right to ask for more" className="mb-8" />
                        <Reveal>
                            <div className="mb-10"><StudyStatus kind="building" /></div>
                        </Reveal>

                        <div className="max-w-3xl space-y-6">
                            <Reveal>
                                <StudyP>
                                    The beta is small on purpose. One action, one direction, one country. It forgets you when you close
                                    the tab.
                                </StudyP>
                            </Reveal>
                            <Reveal delay={80}>
                                <StudyP>
                                    The web app is a different proposition. An account, a balance, history, bill payment, payment links,
                                    send and receive. To offer that, I had to ask for the three things the beta was built to avoid:
                                    identity, credentials, and custody.
                                </StudyP>
                            </Reveal>
                        </div>

                        <div className="mt-12 max-w-4xl border-t border-ink pt-10">
                            <StudyStatement>
                                Not how to add features.{' '}
                                <span className="text-faint">
                                    How to ask for commitment from people who chose us because we asked for none.
                                </span>
                            </StudyStatement>
                        </div>

                        <div className="mt-14">
                            <EwaveImage name="dashboard" index={9} />
                        </div>

                        <div className="mt-16 max-w-3xl">
                            <Reveal>
                                <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-ink mb-6">
                                    Verification you can start without
                                </h3>
                            </Reveal>
                            <div className="space-y-6">
                                <Reveal>
                                    <StudyP>
                                        Nigerian law is clear. An unverified account cannot move money. That is not our rule and it is
                                        not negotiable.
                                    </StudyP>
                                </Reveal>
                                <Reveal delay={80}>
                                    <StudyP>
                                        But people often reach verification at the exact moment they cannot complete it. The BVN is not
                                        to hand. The ID is on another phone. Blocking account creation there does not produce a verified
                                        user. It produces someone who leaves.
                                    </StudyP>
                                </Reveal>
                                <Reveal delay={160}>
                                    <StudyP>
                                        So I put <strong className="text-ink font-semibold">Skip for now</strong> on it. You get an
                                        account and a dashboard that is yours. You just cannot move money until you finish, and the
                                        product tells you so instead of letting you find out at the worst moment. Verification is
                                        progressive, and the prompt stays on your dashboard until it is done.
                                    </StudyP>
                                </Reveal>
                                <Reveal delay={240}>
                                    <StudyP>
                                        The friction I removed was not the compliance. It was the abandonment.
                                    </StudyP>
                                </Reveal>
                            </div>
                        </div>
                        <div className="mt-8">
                            <EwaveImage name="verification" index={10} />
                        </div>

                        <div className="mt-16 max-w-3xl">
                            <Reveal>
                                <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-ink mb-6">
                                    Trust through familiarity, not explanation
                                </h3>
                            </Reveal>
                            <div className="space-y-6">
                                <Reveal>
                                    <StudyP>
                                        Custody was the bigger change. The beta never touches user funds. The account product holds a
                                        balance.
                                    </StudyP>
                                </Reveal>
                                <Reveal delay={80}>
                                    <StudyP>
                                        I chose not to invent an answer to that. Ewave is not the first fintech in this market and our
                                        users are not new to the category. They have used Nigerian fintech apps. They know what a
                                        transaction PIN is for. They know why KYC exists. And Ewave works through established licensed
                                        partners rather than holding funds itself.
                                    </StudyP>
                                </Reveal>
                                <Reveal delay={160}>
                                    <StudyP>
                                        So I designed the interface to behave the way their existing financial apps behave. A PIN
                                        authorises anything that moves value. Security settings sit where you expect them. The dashboard
                                        reads like a banking dashboard. Trust carries over from products people already use.
                                    </StudyP>
                                </Reveal>
                                <Reveal delay={240}>
                                    <StudyP>
                                        That restraint was deliberate. The instinct in a regulated market is to over-explain: long
                                        reassurance copy, security badges, a tour of your compliance posture. All of that signals
                                        novelty, which is the opposite of what a financial product wants to signal.
                                    </StudyP>
                                </Reveal>
                            </div>
                        </div>

                        <div className="mt-16 max-w-3xl">
                            <Reveal>
                                <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-ink mb-6">
                                    The smallest feature, and the point of the whole product
                                </h3>
                            </Reveal>
                            <div className="space-y-6">
                                <Reveal>
                                    <StudyP>
                                        Someone holding stablecoin who wants ₦2,000 of airtime should not have to sell dollars, wait for
                                        naira, then go buy airtime. That is three products and a delay for something that should be one
                                        tap.
                                    </StudyP>
                                </Reveal>
                                <Reveal delay={80}>
                                    <StudyP>
                                        So I priced bills in naira. Airtime, data, electricity, cable. The conversion happens underneath.
                                        The user pays a naira amount, the balance stays in dollars, and both figures are visible before
                                        the PIN. They never perform an exchange. They just pay their bill.
                                    </StudyP>
                                </Reveal>
                                <Reveal delay={160}>
                                    <StudyP>
                                        This is the beta's idea applied to daily life. The beta removed the account so people could get
                                        their money out fast. Bills removes the exchange so they do not have to get it out at all.
                                    </StudyP>
                                </Reveal>
                            </div>
                        </div>

                        <div className="mt-8 space-y-10">
                            <EwaveImage name="bills" index={11} />
                            <EwaveImage name="paymentLinks" index={12} />
                        </div>
                    </div>
                </section>

                {/* 06 */}
                <section data-section="mobile" className="study-anchor px-6 md:px-12 py-16 md:py-24 border-b border-rule">
                    <div className="max-w-5xl mx-auto">
                        <ChapterMark n="06" title="How I designed mobile" className="mb-8" />
                        <Reveal>
                            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted mb-10">
                                In design, approaching implementation
                            </p>
                        </Reveal>

                        <div className="max-w-3xl space-y-6">
                            <Reveal>
                                <StudyP>The obvious move was to shrink the web app onto a phone. I did not do that.</StudyP>
                            </Reveal>
                            <Reveal delay={80}>
                                <StudyP>
                                    Mobile is expected to be the primary surface here, not the secondary one. A design that comes down
                                    from desktop inherits a hierarchy built for someone sitting at a laptop reviewing their finances.
                                    That is not someone standing in a queue trying to send money.
                                </StudyP>
                            </Reveal>
                            <Reveal delay={160}>
                                <StudyP>
                                    So I rebuilt the information architecture around how often people do things. Send, receive, pay and
                                    wallets sit on the home screen. The balance leads in dollars with the naira value directly beneath
                                    it, because that is the dual currency people actually think in.
                                </StudyP>
                            </Reveal>
                        </div>

                        <div className="mt-12">
                            <EwaveImage name="mobileHome" index={13} />
                        </div>

                        <div className="mt-16 max-w-3xl space-y-6">
                            <Reveal>
                                <StudyP>
                                    <strong className="text-ink font-semibold">I put the transaction PIN in onboarding</strong>,
                                    before there is any money in the account. It is the last step of signup rather than an interruption
                                    the first time someone tries to send. Security setup is cheapest at the moment of lowest stakes, and
                                    it means the PIN prompt is recognised later rather than met for the first time.
                                </StudyP>
                            </Reveal>
                            <Reveal delay={80}>
                                <StudyP>
                                    <strong className="text-ink font-semibold">I created the Ewave ID at signup too.</strong> Sending
                                    to another user is a username, not an account number. That removes the most error-prone field in
                                    peer to peer transfer, at least for the transfers where we control both ends.
                                </StudyP>
                            </Reveal>
                        </div>

                        <div className="mt-8">
                            <EwaveImage name="onboarding" index={14} />
                        </div>

                        <div className="mt-16 max-w-3xl">
                            <Reveal>
                                <StudyP>
                                    Mobile is also where the product becomes borderless. International transfer covers the continent:
                                    recipient country, amount, purpose of transfer. I collected the compliance data as an ordinary form
                                    field next to the recipient's name rather than as a checkpoint. Multi-currency fiat wallets appear
                                    in the app labelled <em>coming soon</em>, which is the same status honesty this case study uses,
                                    applied inside the product.
                                </StudyP>
                            </Reveal>
                        </div>

                        <div className="mt-12">
                            <EwaveImage name="sendAndInternational" index={15} />
                        </div>
                    </div>
                </section>

                {/* 07 */}
                <section data-section="network" className="study-anchor px-6 md:px-12 py-16 md:py-24 bg-surface border-b border-rule">
                    <div className="max-w-5xl mx-auto">
                        <ChapterMark n="07" title="Where I broke my own rule" className="mb-8" />
                        <Reveal>
                            <div className="mb-10"><StudyStatus kind="designed" /></div>
                        </Reveal>

                        <div className="max-w-3xl space-y-6">
                            <Reveal>
                                <StudyP>
                                    Everything above is one argument. Absorb the complexity. Ask for as little as possible. Let
                                    familiarity do the explaining.
                                </StudyP>
                            </Reveal>
                            <Reveal delay={80}>
                                <StudyP>Network selection is where I stopped.</StudyP>
                            </Reveal>
                            <Reveal delay={160}>
                                <StudyP>
                                    Send USDC on a chain the destination wallet does not support and the money is gone. No reversal. No
                                    recovery. No support ticket that helps. It is also meaningless to someone who came here to hold
                                    dollars and has no reason to know what Solana is.
                                </StudyP>
                            </Reveal>
                            <Reveal delay={240}>
                                <StudyP>
                                    This is the one place where simplifying is a liability rather than a kindness. So I designed the
                                    opposite way, for comprehension instead of speed.
                                </StudyP>
                            </Reveal>
                        </div>

                        <div className="mt-14 max-w-3xl space-y-10">
                            <Reveal>
                                <div>
                                    <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-ink mb-4">// In the send flow</h4>
                                    <StudyP>
                                        Asset and network come before the address and amount. The ordering is the decision. Someone who
                                        has already pasted an address and typed an amount is committed, and a network selector arriving
                                        then reads as an obstacle to dismiss rather than a choice to make. The step carries a plain
                                        warning written as consequence, not policy: verify the network matches your destination wallet,
                                        wrong network means lost funds.
                                    </StudyP>
                                </div>
                            </Reveal>
                            <Reveal>
                                <div>
                                    <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-ink mb-4">// Then I repeated the network</h4>
                                    <StudyP>
                                        Recipient, amount, network, total, restated before confirmation. That repetition is the actual
                                        safeguard. The convenient pattern is to collect the network once and treat it as settled. But the
                                        one irreversible variable in the transaction is exactly the one that should still be visible at
                                        the moment of commitment. If someone catches their own mistake, it happens here.
                                    </StudyP>
                                </div>
                            </Reveal>
                            <Reveal>
                                <div>
                                    <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-ink mb-4">// Receiving has the same problem in reverse</h4>
                                    <StudyP>
                                        An address generated for the wrong network is just as lossy. So the user picks a network first,
                                        sees it on the address screen, is warned to send only that asset on that chain, and only then
                                        gets the QR and address.
                                    </StudyP>
                                </div>
                            </Reveal>
                        </div>

                        <div className="mt-14">
                            <EwaveImage name="networkAndReview" index={16} />
                        </div>
                    </div>
                </section>

                {/* 08 */}
                <section data-section="status" className="study-anchor px-6 md:px-12 py-16 md:py-24 border-b border-rule">
                    <div className="max-w-5xl mx-auto">
                        <ChapterMark n="08" title="The system holding it together" className="mb-12" />

                        <div className="max-w-4xl">
                            <StudyStatement>
                                Website: understand it. Web app: manage it.{' '}
                                <span className="text-faint">Mobile: live in it.</span>
                            </StudyStatement>
                        </div>

                        <div className="max-w-3xl mt-12">
                            <Reveal>
                                <StudyP>
                                    Three surfaces with three different architectures only read as one product if what sits underneath
                                    is shared. Components, transaction states, confirmation patterns, the way numbers behave under
                                    pressure. That is what let me rebuild mobile from scratch without it feeling like a different
                                    company made it.
                                </StudyP>
                            </Reveal>
                        </div>

                        <div className="mt-16 space-y-5 max-w-3xl">
                            <Reveal><EwaveStatusRow kind="live" items={EWAVE.status.live} /></Reveal>
                            <Reveal delay={80}><EwaveStatusRow kind="building" items={EWAVE.status.building} /></Reveal>
                            <Reveal delay={160}><EwaveStatusRow kind="future" items={EWAVE.status.future} /></Reveal>
                        </div>

                        <div className="max-w-3xl mt-12">
                            <Reveal>
                                <StudyP>
                                    The beta answered whether the idea works, not how well. Next I would instrument step level drop off,
                                    verification completion by tier, repeat frequency by cohort, and abandonment at network selection
                                    specifically. That last one has the highest theoretical drop off and no data behind it yet.
                                </StudyP>
                            </Reveal>
                        </div>

                        <div className="mt-12">
                            <EwaveImage name="currentState" index={17} />
                        </div>
                    </div>
                </section>

                {/* In short */}
                <section className="px-6 md:px-12 py-16 md:py-24 bg-surface border-b border-rule">
                    <div className="max-w-5xl mx-auto">
                        <ChapterMark n="·" title="In short" className="mb-12" />
                        <div className="max-w-3xl space-y-6">
                            <Reveal>
                                <StudyP>
                                    I joined a lean team with an existing product and one designer's worth of everything. Strategy, UX,
                                    visual language, design system, three surfaces, and the engineering conversations that turned them
                                    into code.
                                </StudyP>
                            </Reveal>
                            <Reveal delay={80}>
                                <StudyP>
                                    I shipped a beta that asks nothing of anyone, and people came back roughly five times each. The
                                    product I am designing now asks them for a lot more. Most of my work is making sure it is worth it.
                                </StudyP>
                            </Reveal>
                        </div>

                        <Reveal>
                            <div className="mt-12 flex flex-col sm:flex-row gap-6">
                                <StudyLink href={EWAVE.links.website} label="Visit the live website" />
                                <StudyLink href={EWAVE.links.beta} label="Open the live beta" />
                            </div>
                        </Reveal>
                    </div>
                </section>

                {/* Back to the short version, for readers who reached the end. */}
                <section className="px-6 md:px-12 py-16 md:py-24 border-b border-rule">
                    <div className="max-w-5xl mx-auto">
                        <a
                            href={shortHref}
                            onClick={(event) => {
                                if (event.metaKey || event.ctrlKey || event.shiftKey || event.button === 1) return;
                                event.preventDefault();
                                onReadShort();
                            }}
                            className="group block border-t border-ink pt-8 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focusring"
                        >
                            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted block mb-5">
                                // Shorter
                            </span>
                            <div className="flex items-start justify-between gap-8">
                                <div className="max-w-2xl">
                                    <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-ink mb-4 group-hover:text-body transition-colors">
                                        Back to the short version
                                    </h2>
                                    <p className="text-lg text-body leading-relaxed">
                                        The same story, image-led, in about two minutes.
                                    </p>
                                </div>
                                <div className="w-12 h-12 shrink-0 border border-rule flex items-center justify-center group-hover:bg-inverse group-hover:text-on-inverse transition-colors">
                                    <ArrowLeft size={20} />
                                </div>
                            </div>
                        </a>
                    </div>
                </section>
            </div>
        );

        // Shared chrome: sticky bar with the persistent version switch, and
        // the next-project footer both versions end on.
        const EwaveCaseStudy = ({ variant = 'short', onBack, onNext, onSwitchVariant, variantHref }) => {
            const isFull = variant === 'full';

            return (
                <div className="min-h-screen bg-ground tone-ewave">
                    <div className="case-bar sticky top-3 z-40 mx-auto mt-3 w-fit max-w-[calc(100%-1.5rem)] rounded-full glass ring-1 ring-rule shadow-[var(--shadow-bar)] p-1.5 flex items-center gap-2 md:gap-5">
                        <button
                            onClick={onBack}
                            className="group flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted hover:text-ink transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focusring"
                        >
                            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
                            <span className="hidden sm:inline">Back to Works</span>
                            <span className="sm:hidden">Back</span>
                        </button>

                        <span className="font-bold text-sm tracking-tight hidden md:block">Ewave</span>

                        <EwaveVersionSwitch
                            variant={variant}
                            variantHref={variantHref}
                            onSwitch={onSwitchVariant}
                        />
                    </div>

                    {isFull ? (
                        <EwaveFull
                            shortHref={variantHref('short')}
                            onReadShort={() => onSwitchVariant('short')}
                        />
                    ) : (
                        <EwaveShort
                            fullHref={variantHref('full')}
                            onReadFull={() => onSwitchVariant('full')}
                        />
                    )}

                    <button data-surface="inverse"
                        onClick={onNext}
                        className="w-full text-left p-12 md:p-20 bg-panel text-ink group hover:bg-panel-hover transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-focusring"
                    >
                        <span className="font-mono text-xs text-muted uppercase tracking-widest mb-4 block group-hover:text-ink transition-colors">Next Project</span>
                        <div className="flex items-center justify-between">
                            <span className="block text-4xl md:text-6xl font-bold tracking-tighter">View Next Case</span>
                            <ArrowRight size={32} className="transform group-hover:translate-x-4 transition-transform" />
                        </div>
                    </button>
                </div>
            );
        };

        // ============================================================
        // MINDWELL — one case study, two lengths
        // /work/mindwell       short, 60 to 90 seconds, six visual moments
        // /work/mindwell/full  the research, the rebuild, the model change
        //
        // Every visual is either a real product screenshot or typography set
        // in the page. Nothing illustrated, no diagrams, no infographics.
        // Numbers, status and links live in MINDWELL below.
        // ============================================================

        const MINDWELL = {
            shortStandfirst: 'A private AI wellness companion for university students. Designed, built and tested solo.',
            fullStandfirst: 'A private AI wellness companion for university students. I built the wrong version first.',
            role: 'Product Designer · UX Researcher · AI-assisted Developer',
            team: 'Solo',
            platform: 'Deployed and working',
            scope: 'Research · Product strategy · UX/UI · Frontend · Backend · AI behaviour · Testing',
            stack: 'Claude Code · Claude · ChatGPT · React · Node/Express · Supabase · Vercel',

            links: {
                app: 'https://mindwell-jet.vercel.app/'
            },

            metrics: [
                { val: '87.7', label: 'SUS score', note: 'out of 100' },
                { val: '87.7%', label: 'Task completion' },
                { val: '11', label: 'Research participants' },
                { val: '10', label: 'UAT participants' }
            ],

            // What research overturned, in the reader's reading order.
            reframe: [
                { label: 'What I thought', items: 'Mood tracking · Reminders · Resources · Mental health support', tone: 'was' },
                { label: 'What I learned', items: 'Privacy · Reflection · Existing coping mechanisms · Personalised support · Broader student stress', tone: 'now' },
                { label: 'What changed', items: 'Private reflection · Personalisation · AI when wanted · Mood Memory · Low-pressure support', tone: 'now' }
            ],

            findings: [
                'Privacy was the condition for opening up, not a preference',
                'Students already had informal coping mechanisms',
                'Stress extended well beyond academics',
                'Mood tracking alone wasn’t a reason to open the app',
                'Personalisation mattered more than feature count'
            ],

            // Ratios match the delivered files exactly, so every container is
            // the right shape before the bytes arrive.
            images: {
                hero: {
                    file: '/assets/mindwell/hero', ratio: '3 / 2', title: 'Final product hero',
                    alt: 'MindWell running in a browser: My Space, Let It Out and Mood Memory'
                },
                rebuilt: {
                    kind: 'carousel', ratio: '320 / 227', title: 'The rebuilt product',
                    alt: 'The rebuilt MindWell product',
                    slides: [1, 2, 3, 4, 5, 6].map((n) => `/assets/mindwell/rebuilt-${n}`)
                },
                claudeCode: {
                    kind: 'carousel', ratio: '320 / 227', title: 'Claude Code',
                    alt: 'Building MindWell in Claude Code',
                    slides: [1, 2, 3].map((n) => `/assets/mindwell/claude-code-${n}`)
                },
                journalMode: {
                    kind: 'video', file: '/assets/mindwell/journal-mode',
                    poster: '/assets/mindwell/journal-mode-poster',
                    ratio: '16 / 9', title: 'The Journal Mode decision'
                },
                mindwellAi: {
                    kind: 'video', file: '/assets/mindwell/mindwell-ai',
                    poster: '/assets/mindwell/mindwell-ai-poster',
                    ratio: '16 / 9', title: 'MindWell AI'
                },
                showcase: {
                    kind: 'video', file: '/assets/mindwell/showcase',
                    poster: '/assets/mindwell/showcase-poster',
                    ratio: '16 / 9', title: 'Final product showcase'
                },

                v1: {
                    kind: 'carousel', ratio: '320 / 227', title: 'V1, the first product',
                    alt: 'MindWell V1, built before user research',
                    slides: [1, 2, 3, 4].map((n) => `/assets/mindwell/v1-${n}`)
                },
                // Same file as the first V1 frame, so it costs nothing extra.
                v1Small: { file: '/assets/mindwell/v1-1', ratio: '320 / 227', title: 'V1', alt: 'MindWell V1, built before user research' },
                rebuiltSmall: { file: '/assets/mindwell/rebuilt-1', ratio: '320 / 227', title: 'Rebuild', alt: 'The rebuilt MindWell product' },
                oneIteration: {
                    kind: 'compare', ratio: '320 / 227', title: 'One real iteration',
                    before: '/assets/mindwell/iteration-old',
                    after: '/assets/mindwell/iteration-new',
                    beforeAlt: 'My Space before the redesign',
                    afterAlt: 'My Space after the redesign'
                },
                // The short version closes on the same comparison: different
                // readers, and it is the single clearest picture of the change.
                v1ToFinal: {
                    kind: 'compare', ratio: '320 / 227', title: 'V1 to final',
                    before: '/assets/mindwell/iteration-old',
                    after: '/assets/mindwell/iteration-new',
                    beforeAlt: 'MindWell before the research-driven rebuild',
                    afterAlt: 'MindWell after the research-driven rebuild'
                },
                // Same footage as the closing showcase, deliberately: it walks
                // the whole product, which is exactly what this section needs.
                // Pointing at the same file costs no extra bytes.
                productJourney: {
                    kind: 'video', file: '/assets/mindwell/showcase',
                    poster: '/assets/mindwell/showcase-poster',
                    ratio: '16 / 9', title: 'The product journey'
                }
            }
        };

        const MindWellImage = makeStudyMedia(MINDWELL.images);

        const MINDWELL_TASKS = [
            { task: 'Register and log in', pct: '100%' },
            { task: 'Complete onboarding', pct: '90.9%' },
            { task: 'Record a mood check-in', pct: '100%' },
            { task: 'Write a journal reflection', pct: '90%' },
            { task: 'Hold a MindWell AI conversation', pct: '100%' },
            { task: 'View Mood Memory insights', pct: '100%' },
            { task: 'Find a resource in Gentle Support', pct: '63.6%', weak: true },
            { task: 'Update profile / preferences', pct: '72.7%', weak: true }
        ];

        // A plain table, deliberately. The two rows that failed are the reason
        // it is here, so they carry the weight; everything else stays quiet.
        const MindWellTaskTable = () => (
            <Reveal>
                <table className="w-full border-collapse text-left">
                    <thead>
                        <tr className="border-b border-ink">
                            <th className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted font-normal pb-3">Task</th>
                            <th className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted font-normal pb-3 text-right">Completion</th>
                        </tr>
                    </thead>
                    <tbody>
                        {MINDWELL_TASKS.map((row) => (
                            <tr key={row.task} className="border-b border-rule">
                                <td className={`py-4 pr-6 text-base md:text-lg ${row.weak ? 'text-ink font-bold' : 'text-body-strong'}`}>
                                    {row.task}
                                </td>
                                <td className={`py-4 text-right tabular-nums text-base md:text-lg ${row.weak ? 'text-ink font-bold' : 'text-body-strong'}`}>
                                    {row.pct}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </Reveal>
        );

        // "What I thought / learned / changed", set in the page rather than
        // exported as a graphic. Ink rises as the thinking sharpens.
        const MindWellReframe = () => (
            <div className="border-t border-ink">
                {MINDWELL.reframe.map((block, i) => (
                    <Reveal key={block.label} delay={i * 80}>
                        <div className="border-b border-rule py-8 md:py-10">
                            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted block mb-4">
                                {block.label}
                            </span>
                            <p className={`text-xl md:text-3xl tracking-tight leading-[1.3] ${block.tone === 'was' ? 'text-faint font-medium' : 'text-ink font-semibold'}`}>
                                {block.items}
                            </p>
                        </div>
                    </Reveal>
                ))}
            </div>
        );

        // ---------------------------------------------------------------
        // SHORT — 60 to 90 seconds. Six visual moments, all real product.
        // ---------------------------------------------------------------
        const MindWellShort = ({ onReadFull, fullHref }) => (
            <div>
                <header className="px-6 md:px-12 py-16 md:py-20">
                    <div className="max-w-5xl mx-auto">
                        <div className="max-w-3xl">
                            <Masked>
                                <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-8 text-ink leading-[0.9]">
                                    MindWell
                                </h1>
                            </Masked>
                            <Reveal delay={100}>
                                <p className="text-xl md:text-2xl text-body leading-relaxed">
                                    {MINDWELL.shortStandfirst}
                                </p>
                            </Reveal>
                        </div>

                        <Reveal delay={150}>
                            <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.18em] text-muted leading-loose max-w-3xl">
                                {MINDWELL.role} · Solo<br />
                                React · Node/Express · Supabase · Claude Code · {MINDWELL.platform}
                            </p>
                        </Reveal>

                        {/* Leaves the site. Deliberately a filled button, so it never
                            reads as the same kind of control as "Read the full story",
                            which expands the reading instead. */}
                        <div className="mt-8">
                            <StudyLink href={MINDWELL.links.app} label="Try MindWell" hint="Live product. Opens in a new tab." />
                        </div>

                        <StudyMetrics items={MINDWELL.metrics} className="mt-12" />
                    </div>
                </header>

                <div className="px-6 md:px-12 mb-16 md:mb-20">
                    <div className="max-w-5xl mx-auto">
                        <MindWellImage name="hero" index={1} eager />
                    </div>
                </div>

                {/* --- V1 --- */}
                <section data-section="v1" className="study-anchor px-6 md:px-12 py-16 md:py-20 bg-surface border-b border-rule">
                    <div className="max-w-5xl mx-auto">
                        <div className="max-w-3xl">
                            <Reveal>
                                <StudyP>
                                    <strong className="text-ink font-semibold">I built the wrong product first.</strong> I designed
                                    V1 from my own assumptions about what students needed, without talking to any of them.
                                </StudyP>
                            </Reveal>
                        </div>
                        <div className="mt-12">
                            <MindWellImage
                                name="v1"
                                index={2}
                                caption="V1 — the product I built before talking to users."
                            />
                        </div>
                    </div>
                </section>

                {/* --- Research --- */}
                <section data-section="research" className="study-anchor px-6 md:px-12 py-16 md:py-20 border-b border-rule">
                    <div className="max-w-5xl mx-auto">
                        <div className="max-w-3xl mb-12">
                            <Reveal>
                                <StudyP>
                                    So I stopped, and spoke to 11 students across three Nigerian universities. The real problem wasn’t
                                    tracking. It was that students had nowhere private enough to say anything at all.
                                </StudyP>
                            </Reveal>
                        </div>

                        {/* Visual moment 3: typography in the page, not an export. */}
                        <MindWellReframe />

                        <div className="max-w-3xl mt-14">
                            <Reveal>
                                <StudyP>
                                    I rebuilt the product around one continuous experience: check in, let it out, get support,
                                    understand yourself, keep going.
                                </StudyP>
                            </Reveal>
                        </div>

                        <div className="mt-12">
                            <MindWellImage
                                name="rebuilt"
                                index={4}
                                caption="The product after the rebuild. Compare it against V1 above: research changed the product, not the palette."
                            />
                        </div>
                    </div>
                </section>

                {/* --- Built in front of users --- */}
                <section data-section="users" className="study-anchor px-6 md:px-12 py-16 md:py-20 bg-surface border-b border-rule">
                    <div className="max-w-5xl mx-auto">
                        <Reveal>
                            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-ink border-t border-ink pt-6 mb-8">
                                Then I built it in front of users
                            </h2>
                        </Reveal>

                        <div className="max-w-3xl space-y-6">
                            <Reveal>
                                <StudyP>
                                    I didn’t test once at the end. I put working versions in front of students continuously, on calls,
                                    watching them use it, fixing things while they talked. Two of those conversations changed the
                                    product substantially.
                                </StudyP>
                            </Reveal>
                            <Reveal delay={80}>
                                <StudyP>
                                    <strong className="text-ink font-semibold">A student told me they didn’t always want to chat
                                    with an AI. Sometimes they just wanted to write.</strong> That became Journal Mode: write privately,
                                    no AI response. MindWell AI stayed as the other option, chosen deliberately. The choice comes before
                                    the writing.
                                </StudyP>
                            </Reveal>
                            <Reveal delay={160}>
                                <StudyP>Journal Mode came from a user, not from my plan.</StudyP>
                            </Reveal>
                        </div>

                        <div className="mt-12">
                            <MindWellImage
                                name="journalMode"
                                index={5}
                                caption="The choice sits before the first word, so the privacy guarantee is in place before the vulnerable act, not after it."
                            />
                        </div>

                        <div className="max-w-3xl mt-14">
                            <Reveal>
                                <StudyP>
                                    <strong className="text-ink font-semibold">And the AI didn’t sound right.</strong> The early
                                    responses were generic, correct wellness language that meant nothing to a Nigerian student
                                    describing a Nigerian problem. So I changed the model twice, from the initial integration to Groq to
                                    DeepSeek, until the responses actually landed.
                                </StudyP>
                            </Reveal>
                        </div>

                        <div className="mt-10 max-w-4xl border-t border-ink pt-10">
                            <StudyStatement>
                                “The AI works” and “the AI is right for these users”{' '}
                                <span className="text-faint">are different tests.</span>
                            </StudyStatement>
                        </div>
                    </div>
                </section>

                {/* --- Built it --- */}
                <section data-section="build" className="study-anchor px-6 md:px-12 py-16 md:py-20 border-b border-rule">
                    <div className="max-w-5xl mx-auto">
                        <Reveal>
                            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-ink border-t border-ink pt-6 mb-8">
                                I designed it, then built it
                            </h2>
                        </Reveal>

                        <div className="max-w-3xl">
                            <Reveal>
                                <StudyP>
                                    No handoff. I vibecoded MindWell myself in Claude Code. React, Node/Express, Supabase, JWT auth,
                                    deployed on Vercel. Not a prototype: a working application students used.
                                </StudyP>
                            </Reveal>
                        </div>

                        <div className="mt-12 max-w-4xl border-t border-ink pt-10">
                            <StudyStatement>
                                AI made it cheap to build the wrong thing.{' '}
                                <span className="text-faint">It didn’t make it cheap to know what to build.</span>
                            </StudyStatement>
                        </div>
                    </div>
                </section>

                {/* --- Testing --- */}
                <section data-section="testing" className="study-anchor px-6 md:px-12 py-16 md:py-20 bg-surface border-b border-rule">
                    <div className="max-w-5xl mx-auto">
                        <Reveal>
                            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-ink border-t border-ink pt-6 mb-8">
                                What testing showed
                            </h2>
                        </Reveal>

                        <Reveal>
                            <div className="flex flex-wrap items-baseline gap-x-10 gap-y-4 mb-10">
                                <span className="text-5xl md:text-7xl font-bold tracking-tighter text-ink tabular-nums">87.7</span>
                                <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted">SUS · out of 100</span>
                                <span className="text-5xl md:text-7xl font-bold tracking-tighter text-ink tabular-nums">87.7%</span>
                                <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted">Task completion · 10 students</span>
                            </div>
                        </Reveal>

                        <div className="max-w-3xl space-y-6">
                            <Reveal>
                                <StudyP>
                                    Every task in the core reflection loop cleared 90%. Both failures sat outside it: finding a resource
                                    at 63.6%, and updating preferences at 72.7%. The parts I’d iterated with students constantly were
                                    the parts that worked.
                                </StudyP>
                            </Reveal>
                        </div>

                        <div className="mt-12">
                            <MindWellImage
                                name="v1ToFinal"
                                index={6}
                                caption="V1 on the left, the version students shaped on the right. Where I started, and what I shipped."
                            />
                        </div>
                    </div>
                </section>

                {/* Two controls, deliberately different: one leaves the site, one
                    continues the reading. */}
                <section className="px-6 md:px-12 py-16 md:py-24 border-b border-rule">
                    <div className="max-w-5xl mx-auto">
                        <div className="mb-12">
                            <StudyLink href={MINDWELL.links.app} label="Try MindWell" hint="It’s live." />
                        </div>

                        <a
                            href={fullHref}
                            onClick={(event) => {
                                if (event.metaKey || event.ctrlKey || event.shiftKey || event.button === 1) return;
                                event.preventDefault();
                                onReadFull();
                            }}
                            className="group block border-t border-ink pt-8 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focusring"
                        >
                            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted block mb-5">
                                // Keep reading · about 7 minutes
                            </span>
                            <div className="flex items-start justify-between gap-8">
                                <div className="max-w-2xl">
                                    <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-ink mb-4 group-hover:text-body transition-colors">
                                        Read the full story
                                    </h2>
                                    <p className="text-lg text-body leading-relaxed">
                                        The research, the rebuild, the AI model change, the privacy architecture, the build in Claude
                                        Code, and what I’d fix next.
                                    </p>
                                </div>
                                <div className="w-12 h-12 shrink-0 border border-rule flex items-center justify-center group-hover:bg-inverse group-hover:text-on-inverse transition-colors">
                                    <ArrowRight size={20} />
                                </div>
                            </div>
                        </a>
                    </div>
                </section>
            </div>
        );

        // ---------------------------------------------------------------
        // FULL — the research, the rebuild, the model change.
        // ---------------------------------------------------------------
        const MindWellFull = ({ onReadShort, shortHref }) => {
            const changes = [
                { name: 'Journal Mode', desc: 'The entire reflection experience split in two, from one conversation.' },
                { name: 'The AI provider', desc: 'Changed twice, because the responses didn’t land with Nigerian students.' },
                { name: 'My Space', desc: 'Too busy, so I simplified the dashboard. A calm entry point that feels crowded isn’t calm.' },
                { name: 'Conversation history', desc: 'Made persistent so students could return to earlier reflections instead of starting over.' },
                { name: 'Mood Memory', desc: 'Reworked to read as reflection rather than as a data display.' },
                { name: 'Interface edge cases', desc: 'States and flows I never hit myself, found by watching students use it.' },
                { name: 'Gentle Support', desc: 'The weakest result and the clearest instruction. A resource library nobody can find doesn’t exist.' }
            ];

            const next = [
                { title: 'Resource discovery', desc: 'The 63.6%. I’d fix where support surfaces in the journey, not the library page.' },
                { title: 'The support alert', desc: 'Designed, not built.' },
                { title: 'Making the privacy boundary visible', desc: 'In the interface, not just true in the backend.' },
                { title: 'Offline journaling', desc: 'Connectivity across Nigerian campuses is unreliable.' },
                { title: 'Cross-device continuity and voice transcription', desc: 'Voice recording exists, speech-to-text doesn’t.' },
                { title: 'Wider research', desc: '11 students in research, 10 in testing, mostly from one university. Enough to redirect the product. Not enough to generalise it.' }
            ];

            return (
                <div>
                    <header className="px-6 md:px-12 py-16 md:py-24">
                        <div className="max-w-5xl mx-auto">
                            <div className="max-w-3xl">
                                <Masked>
                                    <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-8 text-ink leading-[0.9]">
                                        MindWell
                                    </h1>
                                </Masked>
                                <Reveal delay={100}>
                                    <p className="text-xl md:text-2xl text-body leading-relaxed">
                                        {MINDWELL.fullStandfirst}
                                    </p>
                                </Reveal>
                            </div>

                            <div className="mt-16 border-t border-b border-rule py-8">
                                <Reveal delay={100}>
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                                        <div>
                                            <span className="font-mono text-[10px] uppercase tracking-widest text-muted block mb-2">Role</span>
                                            <span className="font-medium text-sm md:text-base">{MINDWELL.role}</span>
                                        </div>
                                        <div>
                                            <span className="font-mono text-[10px] uppercase tracking-widest text-muted block mb-2">Team</span>
                                            <span className="font-medium text-sm md:text-base">{MINDWELL.team}</span>
                                        </div>
                                        <div>
                                            <span className="font-mono text-[10px] uppercase tracking-widest text-muted block mb-2">Status</span>
                                            <span className="font-medium text-sm md:text-base">{MINDWELL.platform}</span>
                                        </div>
                                        <div>
                                            <span className="font-mono text-[10px] uppercase tracking-widest text-muted block mb-2">Stack</span>
                                            <span className="font-medium text-sm md:text-base">React · Node/Express · Supabase · Vercel</span>
                                        </div>
                                    </div>
                                </Reveal>
                            </div>

                            <Reveal delay={150}>
                                <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.18em] text-muted leading-loose max-w-3xl">
                                    {MINDWELL.scope}
                                </p>
                            </Reveal>

                            <div className="mt-8">
                                <StudyLink href={MINDWELL.links.app} label="Live product" hint="Opens in a new tab." />
                            </div>

                            <StudyMetrics items={MINDWELL.metrics} className="mt-12" />
                        </div>
                    </header>

                    <div className="px-6 md:px-12 mb-16 md:mb-24">
                        <div className="max-w-5xl mx-auto">
                            <MindWellImage name="hero" index={1} eager />
                        </div>
                    </div>

                    {/* --- I built the wrong product first --- */}
                    <section data-section="v1" className="study-anchor px-6 md:px-12 py-16 md:py-24 bg-surface border-b border-rule">
                        <div className="max-w-5xl mx-auto">
                            <ChapterMark n="·" title="I built the wrong product first" className="mb-12" />

                            <div className="max-w-3xl space-y-6">
                                <Reveal>
                                    <StudyP>I didn’t start MindWell with research. I started building.</StudyP>
                                </Reveal>
                                <Reveal delay={80}>
                                    <StudyP>
                                        I had an idea of what a student wellness product should be, mood tracking, reminders, resources,
                                        some form of support, so I built it.
                                    </StudyP>
                                </Reveal>
                                <Reveal delay={160}>
                                    <StudyP>The first version wasn’t good.</StudyP>
                                </Reveal>
                                <Reveal delay={240}>
                                    <StudyP>
                                        Not because the UI was bad, though it was. Because I’d built the whole thing on what I{' '}
                                        <em>thought</em> students needed without asking a single one.
                                    </StudyP>
                                </Reveal>
                            </div>

                            <div className="mt-14">
                                <MindWellImage
                                    name="v1"
                                    index={2}
                                    caption="V1 — built from my assumptions, before user research."
                                />
                            </div>

                            <div className="max-w-3xl mt-14">
                                <Reveal>
                                    <StudyP>So I stopped polishing V1 and went to talk to students.</StudyP>
                                </Reveal>
                            </div>
                        </div>
                    </section>

                    {/* --- 01 Research --- */}
                    <section data-section="research" className="study-anchor px-6 md:px-12 py-16 md:py-24 border-b border-rule">
                        <div className="max-w-5xl mx-auto">
                            <ChapterMark n="01" title="11 students changed the product" className="mb-12" />

                            <div className="max-w-3xl space-y-6">
                                <Reveal>
                                    <StudyP>
                                        Their stress wasn’t mainly academic. It was finances, relationships, hostel life, family
                                        responsibilities, social pressure, routine, all of it at once.
                                    </StudyP>
                                </Reveal>
                                <Reveal delay={80}>
                                    <StudyP>
                                        They already had ways of coping. Friends, family, prayer, sleep, entertainment, exercise, or
                                        keeping it to themselves. I wasn’t designing into a gap. I was designing into a life that
                                        already had a system.
                                    </StudyP>
                                </Reveal>
                                <Reveal delay={160}>
                                    <StudyP>
                                        And privacy came up constantly, judgement, confidentiality, who might see what they shared. Not
                                        as a feature request. As the condition for using anything like this at all.
                                    </StudyP>
                                </Reveal>
                            </div>

                            {/* Visual moment 3: the evidence, set in the page. */}
                            <div className="mt-16">
                                <Reveal>
                                    <div className="border-t border-ink pt-8">
                                        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted block mb-6">
                                            // Who I spoke to
                                        </span>
                                        <p className="text-2xl md:text-4xl font-bold tracking-tighter text-ink leading-[1.15] max-w-3xl">
                                            11 students · 9 Caleb University · 1 Obafemi Awolowo University · 1 University of Ibadan
                                        </p>
                                    </div>
                                </Reveal>

                                <div className="mt-12 border-t border-rule max-w-4xl">
                                    {MINDWELL.findings.map((finding, i) => (
                                        <Reveal key={finding} delay={i * 60}>
                                            <div className="flex items-baseline gap-6 border-b border-rule py-5">
                                                <span className="font-mono text-[10px] tabular-nums text-muted shrink-0">
                                                    {String(i + 1).padStart(2, '0')}
                                                </span>
                                                <span className="text-lg md:text-xl text-ink leading-relaxed">{finding}</span>
                                            </div>
                                        </Reveal>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-16 max-w-4xl border-t border-ink pt-10">
                                <Reveal>
                                    <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted block mb-5">// I started out thinking</span>
                                    <p className="text-2xl md:text-3xl font-bold tracking-tight leading-[1.25] text-faint">
                                        Students need a better way to track their mental wellbeing.
                                    </p>
                                </Reveal>
                                <Reveal delay={150}>
                                    <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted block mb-5 mt-12">// I ended up understanding</span>
                                    <p className="text-2xl md:text-4xl font-bold tracking-tighter leading-[1.15] text-ink">
                                        Students need a private, trusted space where they can reflect and access support on their own
                                        terms.
                                    </p>
                                </Reveal>
                            </div>

                            {/* Visual moment 4: three stages, anchored by real screens. */}
                            <div className="mt-20 border-t border-ink pt-10">
                                <Reveal>
                                    <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted block mb-10">
                                        // V1 → Research → Rebuild
                                    </span>
                                </Reveal>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 items-start">
                                    <div>
                                        <MindWellImage name="v1Small" index={4} />
                                        <Reveal>
                                            <p className="mt-4 text-base text-body leading-relaxed">
                                                What I thought students needed.
                                            </p>
                                        </Reveal>
                                    </div>
                                    <div className="flex flex-col justify-center h-full">
                                        <Reveal>
                                            <span className="block text-7xl md:text-8xl font-bold tracking-tighter text-ink tabular-nums leading-none">
                                                11
                                            </span>
                                            <span className="block font-mono text-[10px] uppercase tracking-[0.24em] text-muted mt-4">
                                                Students
                                            </span>
                                            <p className="mt-4 text-base text-body leading-relaxed">
                                                What they actually told me.
                                            </p>
                                        </Reveal>
                                    </div>
                                    <div>
                                        <MindWellImage name="rebuiltSmall" index={4} />
                                        <Reveal>
                                            <p className="mt-4 text-base text-body leading-relaxed">
                                                Private reflection, personalised support, AI when wanted.
                                            </p>
                                        </Reveal>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* --- 02 Rebuild --- */}
                    <section className="px-6 md:px-12 py-16 md:py-24 bg-surface border-b border-rule">
                        <div className="max-w-5xl mx-auto">
                            <ChapterMark n="02" title="I rebuilt it around what I’d learned" className="mb-12" />

                            <div className="max-w-3xl">
                                <Reveal>
                                    <StudyP>V1 was a pile of features. The rebuild had to be one continuous experience:</StudyP>
                                </Reveal>
                            </div>

                            <Reveal delay={80}>
                                <div className="mt-10 border-l-2 border-ink pl-6 py-1 max-w-3xl">
                                    <p className="font-mono text-sm md:text-base text-ink leading-loose">
                                        Check in → Let it out → Get support → Understand yourself → Keep going
                                    </p>
                                </div>
                            </Reveal>

                            <div className="max-w-3xl mt-10 space-y-6">
                                <Reveal>
                                    <StudyP>
                                        That gave me <strong className="text-ink font-semibold">My Space</strong> for checking in,{' '}
                                        <strong className="text-ink font-semibold">Let It Out</strong> for reflection,{' '}
                                        <strong className="text-ink font-semibold">MindWell AI</strong> and{' '}
                                        <strong className="text-ink font-semibold">Gentle Support</strong> for support,{' '}
                                        <strong className="text-ink font-semibold">Mood Memory</strong> for patterns over time, and
                                        personalised reminders to keep it going.
                                    </StudyP>
                                </Reveal>
                                <Reveal delay={80}>
                                    <StudyP>
                                        The question stopped being <em>“what else should I add?”</em> and became{' '}
                                        <em>“does this help the student move through the experience?”</em> Anything that couldn’t answer
                                        that got cut.
                                    </StudyP>
                                </Reveal>
                            </div>

                            <div className="mt-16">
                                <MindWellImage name="productJourney" index={5} />
                            </div>
                        </div>
                    </section>

                    {/* --- 03 Built it --- */}
                    <section data-section="build" className="study-anchor px-6 md:px-12 py-16 md:py-24 border-b border-rule">
                        <div className="max-w-5xl mx-auto">
                            <ChapterMark n="03" title="I didn’t hand it off. I built it." className="mb-12" />

                            <div className="max-w-3xl space-y-6">
                                <Reveal>
                                    <StudyP>
                                        There was no developer. I designed MindWell and then{' '}
                                        <strong className="text-ink font-semibold">vibecoded it directly in Claude Code</strong>,
                                        working with Claude and ChatGPT throughout.
                                    </StudyP>
                                </Reveal>
                                <Reveal delay={80}>
                                    <StudyP>
                                        I used AI to reason through problems, explore implementation approaches, write and modify code,
                                        debug and iterate. Then I ran the product and judged the result myself.
                                    </StudyP>
                                </Reveal>
                                <Reveal delay={160}>
                                    <StudyP>
                                        AI wasn’t deciding what MindWell should be.{' '}
                                        <strong className="text-ink font-semibold">I was.</strong> What it did was collapse the
                                        distance between a product decision and a working version I could actually test.
                                    </StudyP>
                                </Reveal>
                                <Reveal delay={240}>
                                    <StudyP>
                                        Which brings up the uncomfortable part. I could build fast, and the first thing I built fast was
                                        wrong.
                                    </StudyP>
                                </Reveal>
                            </div>

                            <div className="mt-14 max-w-4xl border-t border-ink pt-10">
                                <StudyStatement>
                                    AI made it cheap to build the wrong thing.{' '}
                                    <span className="text-faint">It didn’t make it cheap to know what to build.</span>
                                </StudyStatement>
                            </div>

                            <div className="max-w-3xl mt-12">
                                <Reveal>
                                    <StudyP>Speed only helps after you’ve picked the right problem.</StudyP>
                                </Reveal>
                            </div>

                            <div className="mt-16">
                                <MindWellImage name="claudeCode" index={6} />
                            </div>
                        </div>
                    </section>

                    {/* --- 04 In front of users --- */}
                    <section data-section="users" className="study-anchor px-6 md:px-12 py-16 md:py-24 bg-surface border-b border-rule">
                        <div className="max-w-5xl mx-auto">
                            <ChapterMark n="04" title="I built it in front of users" className="mb-12" />

                            <div className="max-w-3xl space-y-6">
                                <Reveal>
                                    <StudyP>
                                        The rebuild wasn’t a phase that finished before testing started.{' '}
                                        <strong className="text-ink font-semibold">They happened at the same time.</strong>
                                    </StudyP>
                                </Reveal>
                                <Reveal delay={80}>
                                    <StudyP>
                                        I put working versions in front of students continuously, not one round of usability testing at
                                        the end, but back-to-back conversations while the product was still moving. I was on calls
                                        watching students use it, and fixing things during the call as they talked.
                                    </StudyP>
                                </Reveal>
                                <Reveal delay={160}>
                                    <StudyP>
                                        That loop is why building fast actually mattered. A student’s feedback could become a working
                                        change before the conversation ended, and I could put it straight back in front of them.
                                    </StudyP>
                                </Reveal>
                                <Reveal delay={240}>
                                    <StudyP>
                                        It surfaced things I’d never have found alone: edge cases I hadn’t considered, states I’d never
                                        tested, places where the interface made sense to me because I’d built it and to nobody else.
                                    </StudyP>
                                </Reveal>
                                <Reveal delay={320}>
                                    <StudyP>Two of those conversations changed the product substantially.</StudyP>
                                </Reveal>
                            </div>

                            {/* Journal Mode */}
                            <div className="mt-20 border-t border-ink pt-8">
                                <Reveal>
                                    <h3 className="text-2xl md:text-4xl font-bold tracking-tighter text-ink mb-8">
                                        The one I didn’t see coming: Journal Mode
                                    </h3>
                                </Reveal>

                                <div className="max-w-3xl space-y-6">
                                    <Reveal>
                                        <StudyP>
                                            I’d built the reflection experience entirely around AI conversation. It was the obvious
                                            build, the AI is the thing the product is nominally about.
                                        </StudyP>
                                    </Reveal>
                                    <Reveal delay={80}>
                                        <StudyP>
                                            Then a student told me they didn’t always want to chat with an AI. Sometimes they just wanted
                                            to write. A journal.
                                        </StudyP>
                                    </Reveal>
                                    <Reveal delay={160}>
                                        <StudyP>
                                            I hadn’t planned for that at all, and it turned out to be the most useful thing anyone told
                                            me.
                                        </StudyP>
                                    </Reveal>
                                </div>

                                <div className="mt-12 max-w-4xl border-t border-rule pt-10">
                                    <StudyStatement>
                                        Not every moment of reflection{' '}
                                        <span className="text-faint">needs a response.</span>
                                    </StudyStatement>
                                </div>

                                <div className="max-w-3xl mt-12 space-y-6">
                                    <Reveal>
                                        <StudyP>
                                            Sometimes you just want to write. No advice. No follow-up question. No AI interpreting what
                                            you just said.
                                        </StudyP>
                                    </Reveal>
                                    <Reveal delay={80}>
                                        <StudyP>So I split it, and put the choice <strong className="text-ink font-semibold">before</strong> the writing:</StudyP>
                                    </Reveal>
                                    <Reveal delay={140}>
                                        <StudyBullets items={[
                                            'Journal Mode — write privately. No AI response.',
                                            'MindWell AI — a guided conversation, when you want one.'
                                        ]} />
                                    </Reveal>
                                    <Reveal delay={200}>
                                        <StudyP>
                                            The alternative was letting the AI decide when to respond. I rejected it: that makes the
                                            product unpredictable at the moment the user is most exposed, and you’d start writing without
                                            knowing whether anything would read it. The choice being explicit, and coming first, is the
                                            entire point.
                                        </StudyP>
                                    </Reveal>
                                    <Reveal delay={260}>
                                        <StudyP>
                                            <strong className="text-ink font-semibold">Journal Mode came from a user. It wasn’t in my
                                            research, and it wasn’t in my plan.</strong>
                                        </StudyP>
                                    </Reveal>
                                </div>

                                <div className="mt-14">
                                    <MindWellImage name="journalMode" index={7} />
                                </div>
                            </div>

                            {/* The AI voice */}
                            <div className="mt-24 border-t border-ink pt-8">
                                <Reveal>
                                    <h3 className="text-2xl md:text-4xl font-bold tracking-tighter text-ink mb-8">
                                        The AI worked. It just didn’t sound right.
                                    </h3>
                                </Reveal>

                                <div className="max-w-3xl space-y-6">
                                    <Reveal>
                                        <StudyP>
                                            The first working version of MindWell AI technically functioned. The responses were generic.
                                        </StudyP>
                                    </Reveal>
                                    <Reveal delay={80}>
                                        <StudyP>
                                            More precisely: they didn’t sound like they were written for the students using them. Broadly
                                            correct wellness language, culturally weightless, not much use to a Nigerian student
                                            describing a Nigerian university problem. Students noticed straight away.
                                        </StudyP>
                                    </Reveal>
                                    <Reveal delay={160}>
                                        <StudyP>
                                            So I stopped treating the model as a fixed part of the stack and started treating it as a
                                            design variable.
                                        </StudyP>
                                    </Reveal>
                                </div>

                                {/* The model change, as a sequence, because it was one. */}
                                <Reveal>
                                    <div className="mt-12 border-t border-rule max-w-4xl">
                                        {[
                                            { step: '01', name: 'The initial integration', desc: 'Responses too generic to be useful.' },
                                            { step: '02', name: 'Groq', desc: 'Better, still not the tone the product needed.' },
                                            { step: '03', name: 'DeepSeek', desc: 'Noticeably better quality and relevance. Now the primary provider, with Groq kept as the fallback so the experience stays available when the primary can’t be reached.' }
                                        ].map((row) => (
                                            <div key={row.step} className="grid grid-cols-1 md:grid-cols-[3rem_10rem_1fr] gap-2 md:gap-8 border-b border-rule py-5">
                                                <span className="font-mono text-[10px] tabular-nums text-muted md:pt-2">{row.step}</span>
                                                <span className="text-lg font-bold tracking-tight text-ink">{row.name}</span>
                                                <span className="text-base text-body leading-relaxed">{row.desc}</span>
                                            </div>
                                        ))}
                                    </div>
                                </Reveal>

                                <div className="max-w-3xl mt-12 space-y-6">
                                    <Reveal>
                                        <StudyP>
                                            Alongside that I kept rewriting the prompting and response behaviour: define the intended
                                            behaviour, implement, test against real student input, find what felt wrong, refine, repeat.
                                        </StudyP>
                                    </Reveal>
                                    <Reveal delay={80}>
                                        <StudyP>
                                            MindWell AI was built to be supportive, reflective and non-clinical, explicitly not to
                                            diagnose or stand in for professional support. MindWell is a preventive wellness tool, not a
                                            therapeutic one, and that had to show up in how the AI talks rather than in a disclaimer
                                            nobody reads. Conversations persist and title themselves, so students can return to an
                                            earlier reflection instead of starting over.
                                        </StudyP>
                                    </Reveal>
                                </div>

                                <div className="mt-14 max-w-4xl border-t border-ink pt-10">
                                    <StudyStatement>
                                        “The AI works” and “the AI is right for these users” are different tests.{' '}
                                        <span className="text-faint">Only users can run the second one.</span>
                                    </StudyStatement>
                                </div>

                                <div className="mt-14">
                                    <MindWellImage name="mindwellAi" index={8} />
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* --- 05 Trust --- */}
                    <section className="px-6 md:px-12 py-16 md:py-24 border-b border-rule">
                        <div className="max-w-5xl mx-auto">
                            <ChapterMark n="05" title="Trust wasn’t a settings screen" className="mb-12" />

                            <div className="max-w-3xl">
                                <Reveal>
                                    <StudyP>One principle ran through everything:</StudyP>
                                </Reveal>
                            </div>

                            <div className="mt-10 max-w-4xl border-t border-ink pt-10">
                                <StudyStatement>
                                    Make students feel safe{' '}
                                    <span className="text-faint">before asking them to share.</span>
                                </StudyStatement>
                            </div>

                            <div className="max-w-3xl mt-14 space-y-6">
                                <Reveal>
                                    <StudyP>
                                        Admins can’t read student data, the admin view shows anonymised aggregates only. Gentle Support
                                        doesn’t store individual reading history. Students can delete all their records. Sessions use
                                        JWT, passwords are bcrypt-hashed, and the architecture separates interface, logic and data.
                                    </StudyP>
                                </Reveal>
                                <Reveal delay={80}>
                                    <div className="border border-rule bg-surface p-6 md:p-8">
                                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted block mb-3">
                                            The honest gap
                                        </span>
                                        <p className="text-base md:text-lg text-body-strong leading-relaxed">
                                            MindWell AI runs on external language-model services, so that text leaves the system. Journal
                                            Mode entries don’t. That distinction is real, but right now it lives in the backend and
                                            should be visible in the interface.
                                        </p>
                                    </div>
                                </Reveal>
                                <Reveal delay={160}>
                                    <StudyP>
                                        There’s also a <strong className="text-ink font-semibold">support alert</strong> in the system
                                        design: five or more consecutive mood entries at 2 or below surfaces a gentle, non-clinical
                                        prompt toward real support, and it stays until acknowledged. It’s specified, not yet built. It’s
                                        first in the queue.
                                    </StudyP>
                                </Reveal>
                            </div>
                        </div>
                    </section>

                    {/* --- 06 Testing --- */}
                    <section data-section="testing" className="study-anchor px-6 md:px-12 py-16 md:py-24 bg-surface border-b border-rule">
                        <div className="max-w-5xl mx-auto">
                            <ChapterMark n="06" title="Testing the finished product" className="mb-12" />

                            <div className="max-w-3xl">
                                <Reveal>
                                    <StudyP>
                                        After all that iteration, I ran formal UAT with{' '}
                                        <strong className="text-ink font-semibold">10 students</strong>, task-based evaluation plus
                                        the System Usability Scale.
                                    </StudyP>
                                </Reveal>
                            </div>

                            {/* Visual moment 9: typography, set large. */}
                            <Reveal>
                                <div className="mt-12 border-t border-ink pt-10 grid grid-cols-1 sm:grid-cols-3 gap-8">
                                    <div>
                                        <span className="block text-5xl md:text-7xl font-bold tracking-tighter text-ink tabular-nums leading-none">87.7</span>
                                        <span className="block font-mono text-[10px] uppercase tracking-[0.24em] text-muted mt-4">System Usability Scale</span>
                                    </div>
                                    <div>
                                        <span className="block text-5xl md:text-7xl font-bold tracking-tighter text-ink tabular-nums leading-none">87.7%</span>
                                        <span className="block font-mono text-[10px] uppercase tracking-[0.24em] text-muted mt-4">Overall task completion</span>
                                    </div>
                                    <div>
                                        <span className="block text-5xl md:text-7xl font-bold tracking-tighter text-ink tabular-nums leading-none">10</span>
                                        <span className="block font-mono text-[10px] uppercase tracking-[0.24em] text-muted mt-4">UAT participants</span>
                                    </div>
                                </div>
                            </Reveal>

                            <div className="mt-16 max-w-4xl">
                                <MindWellTaskTable />
                            </div>

                            <div className="max-w-3xl mt-14 space-y-6">
                                <Reveal>
                                    <StudyP>
                                        The score isn’t the interesting part.{' '}
                                        <strong className="text-ink font-semibold">The bottom two rows are.</strong>
                                    </StudyP>
                                </Reveal>
                                <Reveal delay={80}>
                                    <StudyP>
                                        Every task inside the core reflection loop cleared 90%. Both failures sit outside it: finding a
                                        resource, and changing your own settings.
                                    </StudyP>
                                </Reveal>
                                <Reveal delay={160}>
                                    <StudyP>
                                        That’s consistent with how I built it. I’d iterated the emotional journey with students over and
                                        over, and treated the structural surfaces around it as secondary. The parts I tested constantly
                                        were the parts that worked.
                                    </StudyP>
                                </Reveal>
                            </div>
                        </div>
                    </section>

                    {/* --- 07 What the feedback changed --- */}
                    <section className="px-6 md:px-12 py-16 md:py-24 border-b border-rule">
                        <div className="max-w-5xl mx-auto">
                            <ChapterMark n="07" title="What the feedback changed" className="mb-12" />
                            <div className="max-w-3xl space-y-10">
                                {changes.map((item, i) => (
                                    <Reveal key={item.name} delay={i * 50}>
                                        <div className="border-t border-rule pt-6">
                                            <h4 className="text-xl md:text-2xl font-bold tracking-tight text-ink mb-3">{item.name}</h4>
                                            <StudyP>{item.desc}</StudyP>
                                        </div>
                                    </Reveal>
                                ))}
                            </div>

                            <div className="mt-16">
                                <MindWellImage
                                    name="oneIteration"
                                    index={10}
                                    caption="Feedback into design change. One example."
                                />
                            </div>
                        </div>
                    </section>

                    {/* --- 08 What I'd fix next --- */}
                    <section className="px-6 md:px-12 py-16 md:py-24 bg-surface border-b border-rule">
                        <div className="max-w-5xl mx-auto">
                            <ChapterMark n="08" title="What I’d fix next" className="mb-12" />
                            <div className="max-w-3xl space-y-10">
                                {next.map((item, i) => (
                                    <Reveal key={item.title} delay={i * 50}>
                                        <div className="border-t border-rule pt-6">
                                            <h4 className="text-xl md:text-2xl font-bold tracking-tight text-ink mb-3">{item.title}</h4>
                                            <StudyP>{item.desc}</StudyP>
                                        </div>
                                    </Reveal>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* --- Closing --- */}
                    <section className="px-6 md:px-12 py-16 md:py-24 border-b border-rule">
                        <div className="max-w-5xl mx-auto">
                            <ChapterMark n="·" title="What actually changed" className="mb-12" />

                            <div className="max-w-3xl space-y-6">
                                <Reveal>
                                    <StudyP>The mood tracking stayed. The reminders stayed. The AI stayed.</StudyP>
                                </Reveal>
                                <Reveal delay={80}>
                                    <StudyP>They just stopped being the centre of the product.</StudyP>
                                </Reveal>
                            </div>

                            <div className="mt-16 max-w-4xl border-t border-ink pt-10">
                                <Masked>
                                    <p className="text-2xl md:text-4xl font-bold tracking-tighter leading-[1.15] text-ink">
                                        The first version was my idea.
                                    </p>
                                </Masked>
                                <Masked delay={200}>
                                    <p className="text-2xl md:text-4xl font-bold tracking-tighter leading-[1.15] text-faint">
                                        The final version was shaped by the people I built it for.
                                    </p>
                                </Masked>
                            </div>

                            <div className="mt-16">
                                <MindWellImage name="showcase" index={11} />
                            </div>

                            <Reveal>
                                <div className="mt-14">
                                    <StudyLink href={MINDWELL.links.app} label="Try MindWell" hint="It’s live." />
                                </div>
                            </Reveal>
                        </div>
                    </section>

                    {/* Back to the short version. */}
                    <section className="px-6 md:px-12 py-16 md:py-24 bg-surface border-b border-rule">
                        <div className="max-w-5xl mx-auto">
                            <a
                                href={shortHref}
                                onClick={(event) => {
                                    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button === 1) return;
                                    event.preventDefault();
                                    onReadShort();
                                }}
                                className="group block border-t border-ink pt-8 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focusring"
                            >
                                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted block mb-5">
                                    // Shorter
                                </span>
                                <div className="flex items-start justify-between gap-8">
                                    <div className="max-w-2xl">
                                        <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-ink mb-4 group-hover:text-body transition-colors">
                                            Back to the short version
                                        </h2>
                                        <p className="text-lg text-body leading-relaxed">
                                            The same story in about ninety seconds, carried by six visual moments.
                                        </p>
                                    </div>
                                    <div className="w-12 h-12 shrink-0 border border-rule flex items-center justify-center group-hover:bg-inverse group-hover:text-on-inverse transition-colors">
                                        <ArrowLeft size={20} />
                                    </div>
                                </div>
                            </a>
                        </div>
                    </section>
                </div>
            );
        };

        // Shared chrome, identical in behaviour to Ewave's.
        const MindWellCaseStudy = ({ variant = 'short', onBack, onNext, onSwitchVariant, variantHref }) => (
            <div className="min-h-screen bg-ground tone-mindwell">
                <div className="case-bar sticky top-3 z-40 mx-auto mt-3 w-fit max-w-[calc(100%-1.5rem)] rounded-full glass ring-1 ring-rule shadow-[var(--shadow-bar)] p-1.5 flex items-center gap-2 md:gap-5">
                    <button
                        onClick={onBack}
                        className="group flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted hover:text-ink transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focusring"
                    >
                        <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
                        <span className="hidden sm:inline">Back to Works</span>
                        <span className="sm:hidden">Back</span>
                    </button>

                    <span className="font-bold text-sm tracking-tight hidden md:block">MindWell</span>

                    <EwaveVersionSwitch
                        variant={variant}
                        variantHref={variantHref}
                        onSwitch={onSwitchVariant}
                    />
                </div>

                {variant === 'full' ? (
                    <MindWellFull
                        shortHref={variantHref('short')}
                        onReadShort={() => onSwitchVariant('short')}
                    />
                ) : (
                    <MindWellShort
                        fullHref={variantHref('full')}
                        onReadFull={() => onSwitchVariant('full')}
                    />
                )}

                <button data-surface="inverse"
                    onClick={onNext}
                    className="w-full text-left p-12 md:p-20 bg-panel text-ink group hover:bg-panel-hover transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-focusring"
                >
                    <span className="font-mono text-xs text-muted uppercase tracking-widest mb-4 block group-hover:text-ink transition-colors">Next Project</span>
                    <div className="flex items-center justify-between">
                        <span className="block text-4xl md:text-6xl font-bold tracking-tighter">View Next Case</span>
                        <ArrowRight size={32} className="transform group-hover:translate-x-4 transition-transform" />
                    </div>
                </button>
            </div>
        );

        // ============================================================
        // ROUTING
        // Real URLs via the History API. No router dependency: the whole
        // surface is five shapes, and parse/format below is the single
        // source of truth in both directions.
        //
        // NOTE: pushState only makes URLs real inside the browser. A pasted
        // /work/ewave is a fresh request for a path with no file, so the
        // host has to rewrite unknown paths to index.html — that's what
        // vercel.json does. Locally, serve with `npx serve -s .`
        // (http-server has no SPA fallback and will 404).
        // ============================================================

        const parseRoute = (pathname) => {
            const parts = pathname.replace(/\/+$/, '').split('/').filter(Boolean);
            if (parts.length === 0) return { name: 'home' };
            if (parts[0] === 'about') return { name: 'about' };
            if (parts[0] === 'resume') return { name: 'resume' };
            if (parts[0] === 'work' && parts[1]) {
                return {
                    name: 'work',
                    slug: parts[1].toLowerCase(),
                    variant: parts[2] === 'full' ? 'full' : 'short'
                };
            }
            return { name: 'home' };
        };

        const routeToPath = (route) => {
            if (!route) return '/';
            if (route.name === 'about') return '/about';
            if (route.name === 'resume') return '/resume';
            if (route.name === 'work') {
                return `/work/${route.slug}${route.variant === 'full' ? '/full' : ''}`;
            }
            return '/';
        };

        const sameRoute = (a, b) => routeToPath(a) === routeToPath(b);

        const SITE_ORIGIN = 'https://praiseakindedesign.vercel.app';

        // Per-page share image. Only pages that have their own cover set
        // this; everything else falls back to the site cover in index.html.
        const AUREVIA_OG = SITE_ORIGIN + '/assets/work/aurevia/cs-01-hero.jpg';

        // Contact.
        //
        // Paste a Formspree endpoint here and the form does a real POST with a
        // real success state: create a form at formspree.io, then use the
        // "https://formspree.io/f/xxxxxxxx" URL it gives you. Any endpoint that
        // accepts JSON works the same way, including a Vercel function.
        //
        // Left empty, the form still opens the visitor's mail client, but it
        // also shows the address on screen, so it can never fail in silence.
        const CONTACT_EMAIL = 'Akindepraise5@gmail.com';

        // Per-route <title> and description. These do reach browser tabs,
        // bookmarks, history and Googlebot — unlike og:image, which can't be
        // set from JavaScript in any way a social crawler will see.
        const routeMeta = (route, projects) => {
            const fallback = {
                title: 'Praise Akinde - Product Designer & AI-Native Frontend Developer',
                description: 'Product Designer & AI-Native Frontend Developer with 4+ years of experience helping startups and businesses craft premium digital experiences through product thinking, visual design, AI workflows, and frontend execution.'
            };
            if (!route || route.name === 'home') return fallback;
            if (route.name === 'about') {
                return {
                    title: 'About - Praise Akinde',
                    description: 'Praise, Unfiltered. Designer, builder, teacher, and perpetually curious. The people, teaching, curiosity and life behind the work.'
                };
            }
            if (route.name === 'resume') {
                return {
                    title: 'Resume - Praise Akinde',
                    description: 'Product Designer with 4+ years of experience designing fintech, AI, SaaS and Web3 products from concept to launch.'
                };
            }
            if (route.name === 'work') {
                if (route.slug === 'ewave') {
                    return route.variant === 'full'
                        ? {
                            title: 'Ewave, full case study - Praise Akinde',
                            description: 'The reasoning behind every decision: why the beta asks for nothing, how verification earns the right to ask for more, and the one place I deliberately made the product harder to use.'
                        }
                        : {
                            title: 'Ewave - Praise Akinde',
                            description: 'Sole Product Designer. I rebuilt a stablecoin product from the ground up and shipped it to real users. 1,000+ transactions, 200+ users, $100K+ processed.'
                        };
                }
                if (route.slug === 'aurevia') {
                    return route.variant === 'full'
                        ? {
                            title: 'Aurevia, full case study - Praise Akinde',
                            description: 'The reasoning behind each decision: why the dashboard is a list, how an alert becomes a defensible recommendation, and why French came first.',
                            image: AUREVIA_OG
                        }
                        : {
                            title: 'Aurevia - Praise Akinde',
                            description: 'An adviser workspace for French wealth managers. Self-initiated, designed in French and English, from the brand to a bilingual prototype.',
                            image: AUREVIA_OG
                        };
                }
                if (route.slug === 'mindwell') {
                    return route.variant === 'full'
                        ? {
                            title: 'MindWell, full case study - Praise Akinde',
                            description: 'I built the wrong product first. The research that changed it, the rebuild, the AI model change, the privacy architecture, the build in Claude Code, and what I would fix next.'
                        }
                        : {
                            title: 'MindWell - Praise Akinde',
                            description: 'A private AI wellness companion for university students. Researched, designed, built and tested solo. SUS 87.7 out of 100, 87.7% task completion.'
                        };
                }
                const project = (projects || []).find(p => p.id === route.slug);
                if (project) {
                    return {
                        title: `${project.title} - Praise Akinde`,
                        description: project.desc || fallback.description
                    };
                }
            }
            return fallback;
        };

        const applyRouteMeta = (route, projects) => {
            const meta = routeMeta(route, projects);
            const url = SITE_ORIGIN + routeToPath(route);
            document.title = meta.title;

            const set = (id, attr, value) => {
                const el = document.getElementById(id);
                if (el) el.setAttribute(attr, value);
            };
            const desc = document.querySelector('meta[name="description"]');
            if (desc) desc.setAttribute('content', meta.description);

            set('meta-og-title', 'content', meta.title);
            set('meta-og-description', 'content', meta.description);
            set('meta-og-url', 'content', url);
            set('meta-tw-title', 'content', meta.title);
            set('meta-tw-description', 'content', meta.description);
            set('meta-canonical', 'href', url);

            // og:image only moves for routes that declare one. Note that a
            // social crawler never runs this: it reads the static tag in
            // index.html. This keeps the tag honest for anything that does
            // execute JavaScript.
            if (meta.image) set('meta-og-image', 'content', meta.image);
        };

        // Which mapped section is currently at the top of the viewport.
        // Used to land the reader in the equivalent place when they move
        // between the short and full versions.
        const sectionAtViewportTop = () => {
            const els = Array.from(document.querySelectorAll('[data-section]'));
            let current = null;
            for (const el of els) {
                if (el.getBoundingClientRect().top <= 140) current = el.dataset.section;
            }
            return current;
        };

        const scrollToSection = (key) => {
            if (!key) return false;
            const el = document.querySelector(`[data-section="${key}"]`);
            if (!el) return false;
            const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            el.scrollIntoView({ behavior: reduced ? 'auto' : 'auto', block: 'start' });
            return true;
        };

        // ============================================================
        // AUREVIA — one case study, two lengths
        // /work/aurevia       short, image-led
        // /work/aurevia/full  the reasoning behind each decision
        //
        // Same components as Ewave throughout. Nothing here is a new layout
        // pattern; the only additions anywhere were two status tags
        // (Prototyped, Next) and a caption prefix, both on shared parts.
        //
        // Images are the Figma frames from page "15 — Aurevia · Case study
        // assets", named by frame. Each `file` already points at where the
        // export will live, so dropping the WebP files into
        // assets/work/aurevia/ makes them appear with no code change: until
        // then the media component's onError falls back to the labelled slot.
        // ============================================================

        const AUREVIA = {
            standfirst: 'Solo product designer. I designed a workspace that tells French wealth advisers what to look at first, from the brand to a bilingual prototype.',
            role: 'Solo Product Designer',
            period: '2026',
            client: 'Self-initiated, fictional',
            market: 'France',
            shortMeta: 'Solo product designer · 2026 · Self-initiated case study',
            disciplines: 'Product strategy · UX/UI · Brand identity · Design system · Bilingual prototype',

            links: {
                prototype: 'https://www.figma.com/proto/xpu1qW81vMXcljxoIpwB3q/Aurevia?node-id=234-7593&p=f&viewport=116%2C90%2C0.05&t=9S64bG93sYDPp0tA-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=234%3A6591&page-id=88%3A2',
                walkthrough: 'https://youtu.be/QlIt53t2FRA'
            },

            headline: [
                { val: '7', label: 'Screens in one flow' },
                { val: '2', label: 'Languages, every screen' },
                { val: '1', label: 'Household, every number adds up' }
            ],

            metrics: [
                { val: '7', label: 'Screens in one flow' },
                { val: '2', label: 'Languages, every screen' },
                { val: '1', label: 'Household, every number adds up' },
                { val: '100–150', label: 'Households per adviser' }
            ],

            status: {
                designed: ['Brand identity', 'Design system', '7 screens in French and English'],
                prototyped: ['Clickable flow in both languages'],
                next: ['Test with practising CGPs', 'Meeting mode on tablet', 'Client-facing summary']
            },

            // The Martins' net worth, the way a CGP would say it out loud.
            enveloppes: [
                { enveloppe: 'Assurance vie', held: 'Generali', value: '612 000 €' },
                { enveloppe: 'Résidence principale', held: 'Bordeaux, manual value', value: '400 000 €' },
                { enveloppe: 'PEA', held: 'Boursorama', value: '210 000 €' },
                { enveloppe: 'Liquidités et épargne', held: 'Crédit Agricole', value: '135 000 €' },
                { enveloppe: 'PER', held: 'Swiss Life', value: '95 000 €' },
                { enveloppe: 'Crédit immobilier', held: 'Crédit Agricole, until 2038', value: '−168 000 €' }
            ],

            arbitrages: [
                { n: '1', from: 'UC actions', to: 'UC obligataires', amount: '84 000 €' },
                { n: '2', from: 'Fonds euros', to: 'UC obligataires', amount: '32 000 €' },
                { n: 'Total', from: '', to: '', amount: '116 000 €, 0 € fees, 0 € tax', total: true }
            ],

            images: {
                hero: {
                    file: '/assets/work/aurevia/cs-01-hero', ratio: '4 / 3',
                    title: 'Hero — Tableau de bord (FR)',
                    alt: 'The Aurevia tableau de bord in French: a ranked list of households needing attention, with assets under advice, household count, meetings this week and open alerts above it.'
                },
                dashboardFull: {
                    file: '/assets/work/aurevia/cs-02-tableau-de-bord', ratio: '4 / 3',
                    title: 'Tableau de bord, full width',
                    alt: 'The full tableau de bord: « À traiter en priorité » ranking households by what needs attention today, four summary numbers above and overnight changes beside it.'
                },
                priorityList: {
                    file: '/assets/work/aurevia/cs-03-priority-list', ratio: '4 / 3',
                    title: 'Priority list — status tags close-up',
                    alt: 'Close-up of the priority list rows, each showing the reason it ranked, the next step with a meeting date, and a status tag.'
                },
                household: {
                    file: '/assets/work/aurevia/cs-04-synthese-du-foyer', ratio: '4 / 3',
                    title: 'Synthèse du foyer',
                    alt: 'The Martin household overview broken down by enveloppe: assurance vie, résidence principale, PEA, liquidités, PER and the mortgage, with the family goals beside it.'
                },
                analysis: {
                    file: '/assets/work/aurevia/cs-05-analyse', ratio: '4 / 3',
                    title: 'Analyse — « En clair » + allocation vs cible',
                    alt: 'The analysis screen opening with a plain-language « En clair » sentence, then allocation against target with a tolerance band, performance net of fees and volatility.'
                },
                alerts: {
                    file: '/assets/work/aurevia/cs-06-alertes', ratio: '4 / 3',
                    title: 'Alertes — alert detail',
                    alt: 'An alert showing what was observed, why it matters, the suggested action and the rule that raised it, with buttons to create a recommendation, pause or dismiss.'
                },
                recommendation: {
                    file: '/assets/work/aurevia/cs-07-preconisation', ratio: '4 / 3',
                    title: 'Préconisation — arbitrages + contrôle d’adéquation',
                    alt: 'The recommendation screen in a device mockup: two fund switches inside the Generali assurance vie contract with the suitability check running beside them.'
                },
                recommendationDetail: {
                    file: '/assets/work/aurevia/cs-07b-arbitrages', ratio: '4 / 3',
                    title: 'Préconisation — arbitrages + avant/après',
                    alt: 'The two arbitrages listed with amounts, and a before and after bar showing equities moving from 54 percent to 46 percent against the 45 percent target.'
                },
                suitability: {
                    file: '/assets/work/aurevia/cs-08-controle-adequation', ratio: '4 / 3',
                    title: 'Contrôle d’adéquation, close-up',
                    alt: 'The suitability check passing four of five criteria, with the fifth flagged in amber, and a drafted client justification marked to be reread before sending.'
                },
                meetingFile: {
                    file: '/assets/work/aurevia/cs-09-dossier-de-rdv', ratio: '4 / 3',
                    title: 'Dossier de RDV — ordre du jour + décisions',
                    alt: 'The meeting file for Thursday 8 October: a five-subject agenda timed at 55 of 60 minutes, each tagged with where it came from, and the decisions to record as checkboxes.'
                },
                clientSummary: {
                    file: '/assets/work/aurevia/cs-10-synthese-client', ratio: '4 / 3',
                    title: 'Synthèse client + avant le RDV',
                    alt: 'The client summary in plain French with no jargon, and three things to check before the meeting: a manual property value, a tax notice and a university choice.'
                },
                bilingual: {
                    file: '/assets/work/aurevia/cs-11-en-fr', ratio: '4 / 3',
                    title: 'EN/FR — Dashboard and Tableau de bord side by side',
                    alt: 'The same dashboard in English and French side by side, showing the longer French strings and the localised number and date formats.'
                },
                beforeAfter: {
                    file: '/assets/work/aurevia/cs-12-before-after', ratio: '4 / 3',
                    title: 'Before / after — first build vs final dashboard',
                    alt: 'The first build with green everywhere and a shadow under every card, next to the final dashboard: flat cards, hairline borders and emphasis carried by ink.'
                },
                // CS-13 and CS-14 are tall boards. They keep the content width
                // and run to their natural height, so nothing is cropped.
                brand: {
                    file: '/assets/work/aurevia/cs-13-brand-identity', ratio: '800 / 1999',
                    title: 'Brand identity',
                    alt: 'The Aurevia brand identity board: logotype, colour, the Geist type scale and how the identity behaves across the product.'
                },
                // The 18 second loop. It replaces the dashboard still in
                // both versions, so it opens on CS-02 and starts itself.
                dashboardFilm: {
                    kind: 'video', mode: 'auto',
                    file: '/assets/work/aurevia/video/v-01-dashboard',
                    poster: '/assets/work/aurevia/cs-02-tableau-de-bord',
                    ratio: '350 / 311', title: 'Dashboard film · 18s loop'
                },
                // 42 seconds is long enough that a reader will want to
                // scrub or stop it, so this one carries real controls.
                productFilm: {
                    kind: 'video', mode: 'controls',
                    file: '/assets/work/aurevia/video/v-02-product-film',
                    poster: '/assets/work/aurevia/cs-01-hero',
                    ratio: '1 / 1', title: 'Product film · 42s'
                },
                portefeuille: {
                    file: '/assets/work/aurevia/cs-15-portefeuille', ratio: '4 / 3',
                    title: 'Portefeuille',
                    alt: 'The portfolio screen on desktop, showing holdings by enveloppe with the four of four sources synced indicator.'
                },
                system: {
                    file: '/assets/work/aurevia/cs-14-design-system', ratio: '450 / 829',
                    title: 'Design system',
                    alt: 'The Aurevia design system board: colour and spacing variables, components, status language and the Phosphor icon set, in both languages.'
                }
            }
        };

        const AureviaImage = makeStudyMedia(AUREVIA.images, 'Frame');

        const AureviaStatusRow = ({ items, kind }) => (
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <StudyStatus kind={kind} />
                <span className="text-base md:text-lg text-body-strong">{items.join(' · ')}</span>
            </div>
        );

        // The two data tables, in the plain table style the MindWell results
        // use: hairlines, no fills, totals carried by weight.
        const AureviaEnveloppeTable = () => (
            <Reveal>
                <table className="w-full border-collapse text-left">
                    <thead>
                        <tr className="border-b border-ink">
                            <th className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted font-normal pb-3">Enveloppe</th>
                            <th className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted font-normal pb-3">Held with</th>
                            <th className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted font-normal pb-3 text-right">Value</th>
                        </tr>
                    </thead>
                    <tbody>
                        {AUREVIA.enveloppes.map((row) => (
                            <tr key={row.enveloppe} className="border-b border-rule">
                                <td className="py-4 pr-6 text-base md:text-lg text-ink">{row.enveloppe}</td>
                                <td className="py-4 pr-6 text-base text-body">{row.held}</td>
                                <td className="py-4 text-right tabular-nums text-base md:text-lg text-body-strong">{row.value}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </Reveal>
        );

        const AureviaArbitrageTable = () => (
            <Reveal>
                <table className="w-full border-collapse text-left">
                    <thead>
                        <tr className="border-b border-ink">
                            <th className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted font-normal pb-3">Arbitrage</th>
                            <th className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted font-normal pb-3">From</th>
                            <th className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted font-normal pb-3">To</th>
                            <th className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted font-normal pb-3 text-right">Amount</th>
                        </tr>
                    </thead>
                    <tbody>
                        {AUREVIA.arbitrages.map((row) => (
                            <tr key={row.n} className="border-b border-rule">
                                <td className={`py-4 pr-6 text-base md:text-lg ${row.total ? 'text-ink font-bold' : 'text-ink'}`}>{row.n}</td>
                                <td className="py-4 pr-6 text-base text-body">{row.from}</td>
                                <td className="py-4 pr-6 text-base text-body">{row.to}</td>
                                <td className={`py-4 text-right tabular-nums text-base md:text-lg ${row.total ? 'text-ink font-bold' : 'text-body-strong'}`}>{row.amount}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </Reveal>
        );

        // ---------------------------------------------------------------
        // SHORT — the landing state. Complete on its own, image-led.
        // ---------------------------------------------------------------
        const AureviaShort = ({ onReadFull, fullHref }) => (
            <div>
                <header className="px-6 md:px-12 py-16 md:py-24">
                    <div className="max-w-5xl mx-auto">
                        <div className="max-w-3xl">
                            <Masked>
                                <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-8 text-ink leading-[0.9]">
                                    Aurevia
                                </h1>
                            </Masked>
                            <Reveal delay={100}>
                                <p className="text-xl md:text-2xl text-body leading-relaxed">
                                    {AUREVIA.standfirst}
                                </p>
                            </Reveal>
                        </div>

                        <Reveal delay={150}>
                            <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                                {AUREVIA.shortMeta}
                            </p>
                            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted leading-loose max-w-3xl">
                                {AUREVIA.disciplines}
                            </p>
                        </Reveal>
                    </div>
                </header>

                <div className="px-6 md:px-12 mb-16 md:mb-24">
                    <div className="max-w-5xl mx-auto">
                        <AureviaImage name="hero" index={1} eager />
                    </div>
                </div>

                <section className="px-6 md:px-12 pb-16 md:pb-24 border-b border-rule">
                    <div className="max-w-5xl mx-auto">
                        <StudyMetrics items={AUREVIA.headline} />
                        <Reveal>
                            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                                One adviser, one household, one Thursday meeting.
                            </p>
                        </Reveal>
                    </div>
                </section>

                <section className="px-6 md:px-12 py-16 md:py-24 bg-surface border-b border-rule">
                    <div className="max-w-5xl mx-auto">
                        <ChapterMark n="·" title="What I did" className="mb-10" />
                        <div className="max-w-3xl space-y-6">
                            <Reveal>
                                <StudyP>
                                    A French wealth adviser prepares a client meeting from an insurer portal, a bank platform, a
                                    spreadsheet and handwritten notes. I designed the one place that brings it together and says
                                    what matters first.
                                </StudyP>
                            </Reveal>
                            <Reveal delay={80}>
                                <StudyP>
                                    Self-initiated and fictional. Everything is designed and prototyped in French and English.
                                </StudyP>
                            </Reveal>
                        </div>
                    </div>
                </section>

                {/* --- Start with what needs attention --- */}
                <section data-section="attention" className="study-anchor px-6 md:px-12 py-16 md:py-24 border-b border-rule">
                    <div className="max-w-5xl mx-auto">
                        <Reveal>
                            <div className="flex flex-wrap items-baseline justify-between gap-4 border-t border-ink pt-6 mb-8">
                                <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-ink">
                                    Start with what needs attention
                                </h2>
                                <StudyStatus kind="designed" />
                            </div>
                        </Reveal>

                        <div className="max-w-3xl space-y-6">
                            <Reveal>
                                <StudyP>
                                    Claire opens her tableau de bord on Monday. Instead of widgets, she gets a ranked list: five
                                    households, each with one status and one next step.
                                </StudyP>
                            </Reveal>
                            <Reveal delay={80}>
                                <StudyP>
                                    Drift, idle cash, a tax deadline, a broken data feed, an overdue review. The list is the
                                    dashboard.
                                </StudyP>
                            </Reveal>
                        </div>

                        <div className="mt-12">
                            <AureviaImage name="dashboardFilm" index={1} prefix="Film" title="Dashboard film · 18s loop" />
                        </div>

                        <div className="max-w-3xl mt-14">
                            <Reveal>
                                <StudyP>
                                    <strong className="text-ink font-semibold">The household, by enveloppe.</strong> Assurance vie,
                                    PEA, PER, livrets, property and the mortgage, the way French advisers already think.
                                </StudyP>
                            </Reveal>
                        </div>

                        <div className="mt-12">
                            <AureviaImage name="household" index={2} title="Synthèse du foyer" />
                        </div>

                        <div className="max-w-3xl mt-14">
                            <Reveal>
                                <StudyP>
                                    <strong className="text-ink font-semibold">The analysis, in one sentence.</strong> « En clair »
                                    says it before any chart does: equities sit 9 points above target.
                                </StudyP>
                            </Reveal>
                        </div>

                        <div className="mt-12">
                            <AureviaImage name="analysis" index={3} title="Analyse" />
                        </div>

                        <div className="max-w-3xl mt-14">
                            <Reveal>
                                <StudyP>
                                    <strong className="text-ink font-semibold">Alerts that explain themselves.</strong> What changed,
                                    why it matters, what to do, and the rule that raised it.
                                </StudyP>
                            </Reveal>
                        </div>

                        <div className="mt-12">
                            <AureviaImage name="alerts" index={4} title="Alertes" />
                        </div>
                    </div>
                </section>

                {/* --- From alert to recommendation --- */}
                <section data-section="recommendation" className="study-anchor px-6 md:px-12 py-16 md:py-24 bg-surface border-b border-rule">
                    <div className="max-w-5xl mx-auto">
                        <Reveal>
                            <div className="flex flex-wrap items-baseline justify-between gap-4 border-t border-ink pt-6 mb-8">
                                <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-ink">
                                    From alert to recommendation
                                </h2>
                                <StudyStatus kind="prototyped" />
                            </div>
                        </Reveal>

                        <div className="max-w-3xl">
                            <Reveal>
                                <StudyP>
                                    One click turns the alert into a préconisation: a 116 000 € fund switch inside the assurance vie
                                    contract, no fees, no tax. The suitability check runs beside it, not after it.
                                </StudyP>
                            </Reveal>
                        </div>

                        <div className="mt-12">
                            <AureviaImage name="recommendation" index={5} title="Préconisation — arbitrages + contrôle d’adéquation" />
                        </div>

                        <div className="max-w-3xl mt-14">
                            <Reveal>
                                <StudyP>
                                    By Thursday the dossier de RDV is ready: a 55-minute agenda, the decisions to record, and a
                                    summary Marc and Sophie can actually read.
                                </StudyP>
                            </Reveal>
                        </div>

                        <div className="mt-12">
                            <AureviaImage name="meetingFile" index={6} title="Dossier de RDV" />
                        </div>
                    </div>
                </section>

                {/* --- Built for France --- */}
                <section data-section="french" className="study-anchor px-6 md:px-12 py-16 md:py-24 border-b border-rule">
                    <div className="max-w-5xl mx-auto">
                        <Reveal>
                            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-ink border-t border-ink pt-6 mb-8">
                                Built for France, not translated
                            </h2>
                        </Reveal>

                        <div className="max-w-3xl">
                            <Reveal>
                                <StudyP>
                                    French formats throughout (1 284 000 €, 6,1 %, « mar. 6 oct. 2026 ») and an EN/FR switch on every
                                    screen. French came first; English is the second language, not the other way round.
                                </StudyP>
                            </Reveal>
                        </div>

                        <div className="mt-12">
                            <AureviaImage name="bilingual" index={7} />
                        </div>
                    </div>
                </section>

                {/* --- Where the decision stays --- */}
                <section data-section="tradeoff" className="study-anchor px-6 md:px-12 py-16 md:py-24 bg-surface border-b border-rule">
                    <div className="max-w-5xl mx-auto">
                        <Reveal>
                            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-ink border-t border-ink pt-6 mb-8">
                                Where I left the decision with the adviser
                            </h2>
                        </Reveal>

                        <div className="max-w-3xl">
                            <Reveal>
                                <StudyP>
                                    The suitability check passes 4 of 5 and flags the fifth: Sophie has to accept a lower expected
                                    return. Aurevia does not resolve that. It puts it on the meeting agenda.
                                </StudyP>
                            </Reveal>
                        </div>

                        <div className="mt-12 max-w-4xl border-t border-ink pt-10">
                            <StudyStatement>
                                Show the adviser everything they need to decide,{' '}
                                <span className="text-faint">and decide nothing for them.</span>
                            </StudyStatement>
                        </div>

                        <div className="mt-14 space-y-4">
                            <Reveal><AureviaStatusRow kind="designed" items={AUREVIA.status.designed} /></Reveal>
                            <Reveal delay={80}><AureviaStatusRow kind="prototyped" items={AUREVIA.status.prototyped} /></Reveal>
                            <Reveal delay={160}><AureviaStatusRow kind="next" items={AUREVIA.status.next} /></Reveal>
                        </div>

                        <Reveal>
                            <div className="mt-12 flex flex-col sm:flex-row gap-6">
                                <StudyLink href={AUREVIA.links.prototype} label="View the prototype" />
                                <StudyLink href={AUREVIA.links.walkthrough} label="Watch the walkthrough" secondary />
                            </div>
                        </Reveal>
                    </div>
                </section>

                {/* Keep reading */}
                <section className="px-6 md:px-12 py-16 md:py-24 border-b border-rule">
                    <div className="max-w-5xl mx-auto">
                        <a
                            href={fullHref}
                            onClick={(event) => {
                                if (event.metaKey || event.ctrlKey || event.shiftKey || event.button === 1) return;
                                event.preventDefault();
                                onReadFull();
                            }}
                            className="group block border-t border-ink pt-8 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focusring"
                        >
                            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted block mb-5">
                                // Keep reading
                            </span>
                            <div className="flex items-start justify-between gap-8">
                                <div className="max-w-2xl">
                                    <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-ink mb-4 group-hover:text-body transition-colors">
                                        Read the full case study
                                    </h2>
                                    <p className="text-lg text-body leading-relaxed">
                                        The reasoning behind each decision, what changed between versions, and how the system holds
                                        together.
                                    </p>
                                </div>
                                <div className="w-12 h-12 shrink-0 border border-rule flex items-center justify-center group-hover:bg-inverse group-hover:text-on-inverse transition-colors">
                                    <ArrowRight size={20} />
                                </div>
                            </div>
                        </a>
                    </div>
                </section>
            </div>
        );

        // ---------------------------------------------------------------
        // FULL — the reasoning behind each decision.
        // ---------------------------------------------------------------
        const AureviaFull = ({ onReadShort, shortHref }) => (
            <div>
                <header className="px-6 md:px-12 py-16 md:py-24">
                    <div className="max-w-5xl mx-auto">
                        <div className="max-w-3xl">
                            <Masked>
                                <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-8 text-ink leading-[0.9]">
                                    Aurevia
                                </h1>
                            </Masked>
                            <Reveal delay={100}>
                                <p className="text-xl md:text-2xl text-body leading-relaxed">{AUREVIA.standfirst}</p>
                            </Reveal>
                        </div>

                        <div className="mt-16 border-t border-b border-rule py-8">
                            <Reveal delay={100}>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                                    <div>
                                        <span className="font-mono text-[10px] uppercase tracking-widest text-muted block mb-2">Role</span>
                                        <span className="font-medium text-sm md:text-base">{AUREVIA.role}</span>
                                    </div>
                                    <div>
                                        <span className="font-mono text-[10px] uppercase tracking-widest text-muted block mb-2">Period</span>
                                        <span className="font-medium text-sm md:text-base">{AUREVIA.period}</span>
                                    </div>
                                    <div>
                                        <span className="font-mono text-[10px] uppercase tracking-widest text-muted block mb-2">Client</span>
                                        <span className="font-medium text-sm md:text-base">{AUREVIA.client}</span>
                                    </div>
                                    <div>
                                        <span className="font-mono text-[10px] uppercase tracking-widest text-muted block mb-2">Market</span>
                                        <span className="font-medium text-sm md:text-base">{AUREVIA.market}</span>
                                    </div>
                                </div>
                            </Reveal>
                        </div>

                        <Reveal delay={150}>
                            <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.18em] text-muted leading-loose max-w-3xl">
                                {AUREVIA.disciplines}
                            </p>
                        </Reveal>

                        <StudyMetrics items={AUREVIA.metrics} className="mt-12" />

                        <Reveal delay={100}>
                            <div className="mt-14 border-t border-ink pt-8 max-w-3xl">
                                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted block mb-5">// The short version</span>
                                <p className="text-xl md:text-2xl text-ink leading-relaxed">
                                    French wealth advisers already have tools that collect their clients’ data. What they don’t have
                                    is a tool that tells them where to look. I designed Aurevia to do that, for one adviser preparing
                                    one Thursday meeting, in French first and English second. It is self-initiated and fictional, and
                                    every screen exists in both languages.
                                </p>
                            </div>
                        </Reveal>
                    </div>
                </header>

                <div className="px-6 md:px-12 mb-16 md:mb-24">
                    <div className="max-w-5xl mx-auto">
                        <AureviaImage name="hero" index={1} eager />
                    </div>
                </div>

                <section className="px-6 md:px-12 pb-16 md:pb-24 border-b border-rule">
                    <div className="max-w-3xl mx-auto">
                        <Reveal>
                            <div className="border border-rule bg-surface p-6 md:p-8">
                                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted block mb-3">On status</span>
                                <p className="text-base md:text-lg text-body-strong leading-relaxed">
                                    This covers work at three stages. Everything is labelled{' '}
                                    <strong className="text-ink font-semibold">Designed</strong>,{' '}
                                    <strong className="text-ink font-semibold">Prototyped</strong>,{' '}
                                    <strong className="text-ink font-semibold">Next</strong>.
                                </p>
                            </div>
                        </Reveal>
                    </div>
                </section>

                {/* The product film, where the copy places it: straight
                    after the status note and before section 01. */}
                <div className="px-6 md:px-12 pb-16 md:pb-24">
                    <div className="max-w-5xl mx-auto">
                        <AureviaImage name="productFilm" index={2} prefix="Film" />
                    </div>
                </div>

                {/* --- 01 The problem --- */}
                <section className="px-6 md:px-12 py-16 md:py-24 bg-surface border-b border-rule">
                    <div className="max-w-5xl mx-auto">
                        <ChapterMark n="01" title="The problem I was designing for" className="mb-12" />
                        <div className="max-w-3xl space-y-6">
                            <Reveal>
                                <StudyP>
                                    In France, independent wealth advisers are called CGPs, conseillers en gestion de patrimoine. Most
                                    follow 100 to 150 households. They are legally bound by a devoir de conseil: every recommendation
                                    has to suit the client, and they have to be able to show why.
                                </StudyP>
                            </Reveal>
                            <Reveal delay={80}>
                                <StudyP>
                                    Their data does not live in one place. Insurers run their own portals. Banks run broker platforms.
                                    What doesn’t fit goes into a spreadsheet, and what doesn’t fit there goes into a notebook.
                                </StudyP>
                            </Reveal>
                            <Reveal delay={160}>
                                <StudyP>
                                    I studied the tools French advisers use, Harvest, O2S, Wealthcome and others. They solve
                                    aggregation well. Accounts sync, positions update, totals add up. But the adviser still interprets
                                    all of it alone, household by household, the night before the meeting.
                                </StudyP>
                            </Reveal>
                            <Reveal delay={240}>
                                <StudyP>
                                    That was desk research, not interviews with advisers, and I won’t present it as more. It was enough
                                    to see the gap.
                                </StudyP>
                            </Reveal>
                        </div>

                        <div className="mt-14 max-w-4xl border-t border-ink pt-10">
                            <StudyStatement>
                                Not how to show an adviser more data.{' '}
                                <span className="text-faint">How to tell them what to look at first.</span>
                            </StudyStatement>
                        </div>
                    </div>
                </section>

                {/* --- 02 My role --- */}
                <section className="px-6 md:px-12 py-16 md:py-24 border-b border-rule">
                    <div className="max-w-5xl mx-auto">
                        <ChapterMark n="02" title="My role" className="mb-12" />
                        <div className="max-w-3xl space-y-6">
                            <Reveal>
                                <StudyP>
                                    Solo and self-initiated. I owned everything: positioning, information architecture, flows,
                                    interaction design, the brand identity, the design system and a clickable prototype in two
                                    languages.
                                </StudyP>
                            </Reveal>
                            <Reveal delay={80}>
                                <StudyP>
                                    I also wrote the data. One fictional household, the Martins in Bordeaux, runs through every screen:
                                    Marc, 54, a surgeon, Sophie, 51, an architect, and their children Léa and Hugo. Their numbers
                                    reconcile from screen to screen. A financial product that doesn’t add up loses trust in the first
                                    minute, and so does a case study.
                                </StudyP>
                            </Reveal>
                        </div>
                    </div>
                </section>

                {/* --- 03 What I designed first --- */}
                <section data-section="attention" className="study-anchor px-6 md:px-12 py-16 md:py-24 bg-surface border-b border-rule">
                    <div className="max-w-5xl mx-auto">
                        <Reveal>
                            <div className="flex flex-wrap items-baseline justify-between gap-4 mb-12">
                                <ChapterMark n="03" title="What I designed first" className="flex-1 min-w-[16rem]" />
                                <StudyStatus kind="designed" />
                            </div>
                        </Reveal>

                        <div className="max-w-3xl space-y-6">
                            <Reveal>
                                <StudyP>
                                    The expected dashboard for 118 households is a grid of widgets: an assets chart, an allocation
                                    donut, performance tiles, a calendar. My first version leaned that way, and it looked like every
                                    other wealth platform.
                                </StudyP>
                            </Reveal>
                            <Reveal delay={80}>
                                <StudyP>
                                    So the centre of the tableau de bord became a list. « À traiter en priorité » ranks households by
                                    what needs attention today. Above it sit four numbers: assets under advice (142,6 M€), households,
                                    meetings this week and open alerts. Beside it, what changed overnight.
                                </StudyP>
                            </Reveal>
                        </div>

                        <div className="mt-12">
                            <AureviaImage name="dashboardFilm" index={1} prefix="Film" />
                        </div>

                        <div className="max-w-3xl mt-16">
                            <Reveal>
                                <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-ink mb-8">
                                    Three decisions carry that screen
                                </h3>
                            </Reveal>
                            <div className="space-y-6">
                                <Reveal>
                                    <StudyP>
                                        <strong className="text-ink font-semibold">Every row says why.</strong> Not « Foyer Martin · 3
                                        alertes » but « Actions 54 % vs 45 % ». The reason is the content, so the adviser knows where to
                                        start without opening anything.
                                    </StudyP>
                                </Reveal>
                                <Reveal delay={80}>
                                    <StudyP>
                                        <strong className="text-ink font-semibold">Every row says what’s next.</strong> « Ensuite · RDV
                                        jeu. 8 oct., 10:00 ». The list knows the calendar, so urgency comes from the meeting, not from
                                        the size of the number.
                                    </StudyP>
                                </Reveal>
                                <Reveal delay={160}>
                                    <StudyP>
                                        <strong className="text-ink font-semibold">Bad data ranks like bad advice.</strong> A failed
                                        insurer feed sits in the same list as a portfolio drift, tagged « Données ». Advice built on
                                        stale data is a compliance problem, so it gets the same weight.
                                    </StudyP>
                                </Reveal>
                            </div>
                        </div>

                        <div className="mt-12">
                            <AureviaImage name="priorityList" index={3} />
                        </div>

                        <div className="max-w-3xl mt-16">
                            <Reveal>
                                <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-ink mb-8">
                                    The household, by enveloppe
                                </h3>
                            </Reveal>
                            <Reveal>
                                <StudyP>
                                    French advisers think in tax wrappers, so the household overview does too. The Martins’ net worth of
                                    1 284 000 € is broken down the way a CGP would say it out loud:
                                </StudyP>
                            </Reveal>
                        </div>

                        <div className="mt-10 max-w-4xl">
                            <AureviaEnveloppeTable />
                        </div>

                        <div className="max-w-3xl mt-12">
                            <Reveal>
                                <StudyP>
                                    Next to it are the family’s goals and how far along each one is: Marc retiring at 62, Léa’s studies,
                                    and a second home in Arcachon that is behind schedule.
                                </StudyP>
                            </Reveal>
                        </div>

                        <div className="mt-12">
                            <AureviaImage name="household" index={4} />
                        </div>

                        <div className="max-w-3xl mt-16">
                            <Reveal>
                                <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-ink mb-8">
                                    The analysis starts with a sentence
                                </h3>
                            </Reveal>
                            <div className="space-y-6">
                                <Reveal>
                                    <StudyP>
                                        An adviser has to explain the portfolio to the client in one sentence anyway, so the analysis
                                        says it first. « En clair »: equities are 9 points above the Équilibré target and bonds are 12
                                        points short. The portfolio carries more risk than Marc and Sophie agreed to, even though it
                                        beats its index.
                                    </StudyP>
                                </Reveal>
                                <Reveal delay={80}>
                                    <StudyP>
                                        The evidence sits underneath: allocation against target with a ±5 point tolerance band,
                                        performance net of fees (+9,4 % against +7,1 % for the index), and volatility at 9,6 % against an
                                        agreed range of 6–9 %.
                                    </StudyP>
                                </Reveal>
                            </div>
                        </div>

                        <div className="mt-12">
                            <AureviaImage name="analysis" index={5} />
                        </div>
                    </div>
                </section>

                {/* --- 04 From alert to recommendation --- */}
                <section data-section="recommendation" className="study-anchor px-6 md:px-12 py-16 md:py-24 border-b border-rule">
                    <div className="max-w-5xl mx-auto">
                        <Reveal>
                            <div className="flex flex-wrap items-baseline justify-between gap-4 mb-12">
                                <ChapterMark n="04" title="What happens after « look here »" className="flex-1 min-w-[16rem]" />
                                <StudyStatus kind="prototyped" />
                            </div>
                        </Reveal>

                        <div className="max-w-3xl space-y-6">
                            <Reveal>
                                <StudyP>
                                    Telling an adviser where to look is half the job. The other half is what they do next, and in France
                                    that has to be defensible.
                                </StudyP>
                            </Reveal>
                            <Reveal delay={80}>
                                <StudyP>
                                    Every alert has the same four parts: what was observed, why it matters, the suggested action, and
                                    the rule that raised it. For the Martins: equities at 54 % against a 45 % target, a volatility of
                                    9,6 % for an agreed range of 6–9 %, and a 20 % market fall that would cost about 114 000 €.
                                </StudyP>
                            </Reveal>
                            <Reveal delay={160}>
                                <StudyP>
                                    <strong className="text-ink font-semibold">The rule is visible.</strong> « Règle A-03 : an asset
                                    class more than 5 points from target for 30 days. » An alert that can’t say why it fired is noise
                                    advisers learn to ignore. One that can is auditable.
                                </StudyP>
                            </Reveal>
                            <Reveal delay={240}>
                                <StudyP>
                                    Three buttons follow: create a recommendation, pause, dismiss. Nothing happens without the adviser.
                                </StudyP>
                            </Reveal>
                        </div>

                        <div className="mt-12">
                            <AureviaImage name="alerts" index={6} />
                        </div>

                        <div className="max-w-3xl mt-16">
                            <Reveal>
                                <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-ink mb-8">
                                    The recommendation
                                </h3>
                            </Reveal>
                            <Reveal>
                                <StudyP>
                                    One click turns the alert into a draft préconisation: rebalance to the Équilibré target with two fund
                                    switches inside the Generali assurance vie contract.
                                </StudyP>
                            </Reveal>
                        </div>

                        <div className="mt-10 max-w-4xl">
                            <AureviaArbitrageTable />
                        </div>

                        <div className="max-w-3xl mt-12 space-y-6">
                            <Reveal>
                                <StudyP>
                                    The switch happens inside the contract on purpose. An arbitrage within an assurance vie has no tax
                                    impact, which is exactly the lever a French adviser would reach for first.
                                </StudyP>
                            </Reveal>
                            <Reveal delay={80}>
                                <StudyP>
                                    A before and after bar shows equities moving from 54 % to 46 % against the 45 % target. The expected
                                    impact sits beside it: volatility from 9,6 % to 7,4 %, risk indicator from 5/7 to 4/7, expected
                                    return from 5,1 % to 4,5 %.
                                </StudyP>
                            </Reveal>
                        </div>

                        <div className="mt-12 space-y-10">
                            <AureviaImage name="recommendation" index={7} />
                            <AureviaImage name="recommendationDetail" index="07b" />
                        </div>

                        <div className="max-w-3xl mt-16 space-y-6">
                            <Reveal>
                                <StudyP>
                                    <strong className="text-ink font-semibold">Suitability beside the decision, not after it.</strong>{' '}
                                    Most tools treat the contrôle d’adéquation as a form filled in once the decision is made. Here it
                                    runs next to the numbers. It passes 4 of 5 checks, and the fifth is flagged in amber: Sophie has to
                                    accept a lower expected return.
                                </StudyP>
                            </Reveal>
                            <Reveal delay={80}>
                                <StudyP>
                                    Underneath, a justification for the client file is drafted from the alert, marked « à relire avant
                                    envoi »: to be reread before it is sent.
                                </StudyP>
                            </Reveal>
                        </div>

                        <div className="mt-12">
                            <AureviaImage name="suitability" index={8} />
                        </div>
                    </div>
                </section>

                {/* --- 05 The meeting file --- */}
                <section data-section="meeting" className="study-anchor px-6 md:px-12 py-16 md:py-24 bg-surface border-b border-rule">
                    <div className="max-w-5xl mx-auto">
                        <Reveal>
                            <div className="flex flex-wrap items-baseline justify-between gap-4 mb-12">
                                <ChapterMark n="05" title="Where the week ends up" className="flex-1 min-w-[16rem]" />
                                <StudyStatus kind="designed" />
                            </div>
                        </Reveal>

                        <div className="max-w-3xl space-y-6">
                            <Reveal>
                                <StudyP>
                                    Everything above feeds one screen: the dossier de RDV for Thursday 8 October, 10:00, 60 minutes,
                                    Marc and Sophie at the Bordeaux office. Its status reads « Prêt », ready.
                                </StudyP>
                            </Reveal>
                            <Reveal delay={80}>
                                <StudyP>
                                    The agenda has five subjects timed at 55 of the 60 minutes: what has changed since March, the
                                    portfolio review, the rebalancing proposal, the delayed Arcachon savings goal, and Sophie’s PER
                                    contribution before 31 December. Each subject carries the tag of where it came from: a
                                    recommendation, a goal behind schedule, an opportunity.
                                </StudyP>
                            </Reveal>
                            <Reveal delay={160}>
                                <StudyP>
                                    Below it are the decisions to record during the meeting, as checkboxes. They feed the suitability
                                    declaration, so the paperwork is done when the meeting ends.
                                </StudyP>
                            </Reveal>
                        </div>

                        <div className="mt-12">
                            <AureviaImage name="meetingFile" index={9} />
                        </div>

                        <div className="max-w-3xl mt-16 space-y-6">
                            <Reveal>
                                <StudyP>
                                    <strong className="text-ink font-semibold">Two audiences, one file.</strong> On the right is exactly
                                    what Marc and Sophie receive: a client summary in plain French, with no tickers, no basis points and
                                    no jargon. « Une part un peu plus importante de votre épargne est investie en actions que prévu. » A
                                    little more of your savings is in equities than planned.
                                </StudyP>
                            </Reveal>
                            <Reveal delay={80}>
                                <StudyP>
                                    Under it, three things to check before the meeting: a property value entered by hand, Sophie’s tax
                                    notice for her PER ceiling, and Léa’s choice of university, which changes the family’s cash needs in
                                    2027.
                                </StudyP>
                            </Reveal>
                        </div>

                        <div className="mt-12">
                            <AureviaImage name="clientSummary" index={10} />
                        </div>
                    </div>
                </section>

                {/* --- 06 Why French came first --- */}
                <section data-section="french" className="study-anchor px-6 md:px-12 py-16 md:py-24 border-b border-rule">
                    <div className="max-w-5xl mx-auto">
                        <ChapterMark n="06" title="Why French came first" className="mb-12" />

                        <div className="max-w-3xl space-y-6">
                            <Reveal>
                                <StudyP>
                                    Most CGPs work in French, so French was the source and English the translation. Layouts were sized
                                    for French strings, which run longer: « Tableau de bord » against « Dashboard », « Rendez-vous »
                                    against « Meetings ».
                                </StudyP>
                            </Reveal>
                            <Reveal delay={80}>
                                <StudyP>Translation was never find and replace:</StudyP>
                            </Reveal>
                            <Reveal delay={160}>
                                <StudyBullets items={[
                                    'Numbers. €142.6M becomes 142,6 M€, 1,284,000 becomes 1 284 000 €, 6.1% becomes 6,1 %.',
                                    'Dates. « jeu. 8 oct. », not « Thu 8 Oct ».',
                                    'Words. « Insights » became « Alertes », not « Aperçus », because that is what an adviser calls them. Balanced 4/7 became Équilibré 4/7.',
                                    'Concepts with no clean English twin were designed as French concepts first: enveloppe, arbitrage, fonds euros, devoir de conseil.'
                                ]} />
                            </Reveal>
                            <Reveal delay={240}>
                                <StudyP>
                                    An EN/FR switch sits in the top bar of every screen, and every screen exists in both languages.
                                </StudyP>
                            </Reveal>
                        </div>

                        <div className="mt-12">
                            <AureviaImage name="bilingual" index={11} />
                        </div>
                    </div>
                </section>

                {/* --- 07 What I took out --- */}
                <section className="px-6 md:px-12 py-16 md:py-24 bg-surface border-b border-rule">
                    <div className="max-w-5xl mx-auto">
                        <ChapterMark n="07" title="What I took out" className="mb-12" />

                        <div className="max-w-3xl space-y-6">
                            <Reveal>
                                <StudyP>
                                    The first build looked premium in the way most fintech does: green everywhere, a shadow under every
                                    card, a busy top bar. It also made every number look equally important, which is the opposite of the
                                    promise.
                                </StudyP>
                            </Reveal>
                            <Reveal delay={80}>
                                <StudyP>So I spent a round only removing things.</StudyP>
                            </Reveal>
                            <Reveal delay={160}>
                                <StudyBullets items={[
                                    'Green went back to the brand. It now lives in the navigation and the one hero card. Emphasis is ink, not colour.',
                                    'Shadows went entirely. Flat cards with a hairline border. A shadow tells the eye “this matters”, and when everything has one, nothing does.',
                                    'Two cards per row, at most. After the highlight row, no section puts more than two cards side by side.',
                                    'The top bar lost weight. Search, the language switch and notifications. Nothing else.',
                                    'The back button earned its place. I asked what it was for on every screen. It belongs only below the top level, so the dashboard has no back button or breadcrumb and the household pages do.'
                                ]} />
                            </Reveal>
                            <Reveal delay={240}>
                                <StudyP>
                                    I also explored a second brand direction in cobalt and ink, on a duplicate file so the original
                                    stayed intact.
                                </StudyP>
                            </Reveal>
                        </div>

                        <div className="mt-12">
                            <AureviaImage name="beforeAfter" index={12} />
                        </div>

                        <div className="mt-14 max-w-4xl border-t border-ink pt-10">
                            <StudyStatement>
                                Every cut made the screens calmer{' '}
                                <span className="text-faint">and the numbers easier to trust.</span>
                            </StudyStatement>
                        </div>
                    </div>
                </section>

                {/* --- Tradeoffs --- */}
                <section data-section="tradeoff" className="study-anchor px-6 md:px-12 py-16 md:py-24 border-b border-rule">
                    <div className="max-w-5xl mx-auto">
                        <ChapterMark n="·" title="Tradeoffs" className="mb-12" />

                        <div className="max-w-3xl">
                            <Reveal>
                                <StudyP>
                                    Everything above is one argument: absorb the noise so the adviser sees what matters. There are two
                                    places where I deliberately held back.
                                </StudyP>
                            </Reveal>
                        </div>

                        <div className="max-w-3xl mt-14">
                            <Reveal>
                                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted block mb-5">
                                    // Decisions stay with the adviser
                                </span>
                            </Reveal>
                            <div className="space-y-6">
                                <Reveal>
                                    <StudyP>
                                        Aurevia could have rebalanced the portfolio on its own. Every input was there. It doesn’t. Alerts
                                        suggest, recommendations are drafts, the suitability check flags instead of blocking, and the
                                        client justification is marked to be reread.
                                    </StudyP>
                                </Reveal>
                                <Reveal delay={80}>
                                    <StudyP>
                                        Under a devoir de conseil, the adviser signs the advice. The product’s job is to make that
                                        decision fast and well-founded, not to take it away.
                                    </StudyP>
                                </Reveal>
                            </div>
                        </div>

                        <div className="max-w-3xl mt-14">
                            <Reveal>
                                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted block mb-5">
                                    // The data says what it doesn’t know
                                </span>
                            </Reveal>
                            <div className="space-y-6">
                                <Reveal>
                                    <StudyP>
                                        A clean number with hidden origins is worse than a labelled one. So the main residence reads
                                        « valeur manuelle ». The sidebar says when the data last synced and that 4 manual values need
                                        checking. The portfolio shows 4 of 4 sources synced.
                                    </StudyP>
                                </Reveal>
                                <Reveal delay={80}>
                                    <StudyP>
                                        That is the opposite of hiding complexity. It is the one kind an adviser cannot afford not to see.
                                    </StudyP>
                                </Reveal>
                            </div>
                        </div>

                        <div className="mt-14 max-w-4xl border-t border-ink pt-10">
                            <StudyStatement>
                                Absorb the noise,{' '}
                                <span className="text-faint">never the judgement.</span>
                            </StudyStatement>
                        </div>
                    </div>
                </section>

                {/* --- 08 The system --- */}
                <section className="px-6 md:px-12 py-16 md:py-24 bg-surface border-b border-rule">
                    <div className="max-w-5xl mx-auto">
                        <ChapterMark n="08" title="The system holding it together" className="mb-12" />

                        <div className="max-w-3xl">
                            <Reveal>
                                <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-ink mb-8">
                                    Dashboard: notice it. Household: understand it. Meeting file: say it.
                                </h3>
                            </Reveal>
                            <div className="space-y-6">
                                <Reveal>
                                    <StudyP>
                                        Seven screens only read as one product if what sits underneath is shared. The brand, the Geist type
                                        scale, colour and spacing variables, the components and the Phosphor icon set are one system in
                                        Figma, in both languages.
                                    </StudyP>
                                </Reveal>
                                <Reveal delay={80}>
                                    <StudyP>
                                        So is the language of status. A drift that appears as « Dérive » on Monday’s dashboard is the same
                                        object as the alert, the préconisation and the agenda item on Thursday. It never changes name on
                                        the way.
                                    </StudyP>
                                </Reveal>
                            </div>
                        </div>

                        {/* Tall boards: full height inside the same content width. */}
                        <div className="mt-14 space-y-12">
                            <AureviaImage name="brand" index={13} />
                            <AureviaImage name="system" index={14} />
                        </div>

                        <div className="mt-16 space-y-4">
                            <Reveal><AureviaStatusRow kind="designed" items={AUREVIA.status.designed} /></Reveal>
                            <Reveal delay={80}><AureviaStatusRow kind="prototyped" items={AUREVIA.status.prototyped} /></Reveal>
                            <Reveal delay={160}><AureviaStatusRow kind="next" items={AUREVIA.status.next} /></Reveal>
                        </div>

                        <div className="max-w-3xl mt-12">
                            <Reveal>
                                <StudyP>
                                    The concept answers whether the idea holds together, not whether advisers want it. Next I would put
                                    the prototype in front of practising CGPs. Can they find the first household to call in under a
                                    minute? Do they trust « En clair »? Does the suitability check match how their compliance actually
                                    works?
                                </StudyP>
                            </Reveal>
                        </div>
                    </div>
                </section>

                {/* --- In short --- */}
                <section className="px-6 md:px-12 py-16 md:py-24 border-b border-rule">
                    <div className="max-w-5xl mx-auto">
                        <ChapterMark n="·" title="In short" className="mb-12" />
                        <div className="max-w-3xl space-y-6">
                            <Reveal>
                                <StudyP>
                                    I set out to design one moment: the second an adviser knows where to look. The enveloppes, the
                                    alerts, the recommendation and the meeting file all exist to make that moment trustworthy.
                                </StudyP>
                            </Reveal>
                            <Reveal delay={80}>
                                <StudyP>The biggest lesson: in finance, trust comes from clarity, not density.</StudyP>
                            </Reveal>
                        </div>

                        <Reveal>
                            <div className="mt-12 flex flex-col sm:flex-row gap-6">
                                <StudyLink href={AUREVIA.links.prototype} label="View the prototype" />
                                <StudyLink href={AUREVIA.links.walkthrough} label="Watch the walkthrough" secondary />
                            </div>
                        </Reveal>

                        <Reveal>
                            <p className="mt-12 font-mono text-[10px] uppercase tracking-[0.18em] text-muted leading-loose max-w-3xl">
                                Aurevia is a self-initiated, fictional project and isn’t affiliated with any company. Harvest, O2S and
                                Wealthcome are named as market context only.
                            </p>
                        </Reveal>
                    </div>
                </section>

                {/* Back to the short version */}
                <section className="px-6 md:px-12 py-16 md:py-24 border-b border-rule">
                    <div className="max-w-5xl mx-auto">
                        <a
                            href={shortHref}
                            onClick={(event) => {
                                if (event.metaKey || event.ctrlKey || event.shiftKey || event.button === 1) return;
                                event.preventDefault();
                                onReadShort();
                            }}
                            className="group block border-t border-ink pt-8 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focusring"
                        >
                            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted block mb-5">
                                // Shorter
                            </span>
                            <div className="flex items-start justify-between gap-8">
                                <div className="max-w-2xl">
                                    <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-ink mb-4 group-hover:text-body transition-colors">
                                        Back to the short version
                                    </h2>
                                    <p className="text-lg text-body leading-relaxed">
                                        The same story, image-led, in about two minutes.
                                    </p>
                                </div>
                                <div className="w-12 h-12 shrink-0 border border-rule flex items-center justify-center group-hover:bg-inverse group-hover:text-on-inverse transition-colors">
                                    <ArrowLeft size={20} />
                                </div>
                            </div>
                        </a>
                    </div>
                </section>
            </div>
        );

        const AureviaCaseStudy = ({ variant = 'short', onBack, onNext, onSwitchVariant, variantHref }) => {
            const isFull = variant === 'full';

            return (
                <div className="min-h-screen bg-ground tone-aurevia">
                    <div className="case-bar sticky top-3 z-40 mx-auto mt-3 w-fit max-w-[calc(100%-1.5rem)] rounded-full glass ring-1 ring-rule shadow-[var(--shadow-bar)] p-1.5 flex items-center gap-2 md:gap-5">
                        <button
                            onClick={onBack}
                            className="group flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted hover:text-ink transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focusring"
                        >
                            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
                            <span className="hidden sm:inline">Back to Works</span>
                            <span className="sm:hidden">Back</span>
                        </button>

                        <span className="font-bold text-sm tracking-tight hidden md:block">Aurevia</span>

                        <EwaveVersionSwitch
                            variant={variant}
                            variantHref={variantHref}
                            onSwitch={onSwitchVariant}
                        />
                    </div>

                    {isFull ? (
                        <AureviaFull
                            shortHref={variantHref('short')}
                            onReadShort={() => onSwitchVariant('short')}
                        />
                    ) : (
                        <AureviaShort
                            fullHref={variantHref('full')}
                            onReadFull={() => onSwitchVariant('full')}
                        />
                    )}

                    <button data-surface="inverse"
                        onClick={onNext}
                        className="w-full text-left p-12 md:p-20 bg-panel text-ink group hover:bg-panel-hover transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-focusring"
                    >
                        <span className="font-mono text-xs text-muted uppercase tracking-widest mb-4 block group-hover:text-ink transition-colors">Next Project</span>
                        <div className="flex items-center justify-between">
                            <span className="block text-4xl md:text-6xl font-bold tracking-tighter">View Next Case</span>
                            <ArrowRight size={32} className="transform group-hover:translate-x-4 transition-transform" />
                        </div>
                    </button>
                </div>
            );
        };

        // ============================================================
        // DEVELOPMENT WORK — the builds from the dev portfolio, shown here
        // so nobody has to leave the site to see them. Copy, tags and links
        // are carried over as they appear on the dev portfolio. Each one has
        // a screen recording: it previews on hover and plays in full in a
        // player, with the live site one click away.
        // ============================================================
        const DEV_PROJECTS = [
            {
                id: 'ten10',
                title: 'Ten10',
                category: 'Technology Consultancy',
                poster: '/assets/dev/ten10.jpg',
                video: '/assets/dev/ten10.mp4',
                tags: ['HTML5', 'CSS3', 'Vanilla JS'],
                description: 'A modern digital experience for Ten10, redesigned to strengthen its visual identity, simplify the user journey, and create a more engaging conversion-focused website.',
                link: 'https://test-amber-alpha-16.vercel.app/',
                tone: '#E8408A'
            },
            {
                id: 'ewave-site',
                title: 'Ewave',
                category: 'Fintech & Web3',
                poster: '/assets/dev/ewave.jpg',
                video: '/assets/dev/ewave.mp4',
                tags: ['Stablecoin', 'Fintech', 'Web3'],
                description: 'A borderless finance experience that helps users move, save, and manage stablecoins as easily as everyday money.',
                link: 'https://useewave.com/',
                tone: '#6C4CF1'
            },
            {
                id: 'monocrm',
                title: 'MonoCRM',
                category: 'Financial Infrastructure',
                poster: '/assets/dev/monocrm.png',
                video: '/assets/dev/monocrm.mp4',
                tags: ['React', 'Node.js', 'API'],
                description: 'The open infrastructure powering modern sales teams. Link customer accounts, enrich data, and verify identity—all through a single, powerful API.',
                link: 'https://firsttest-xi.vercel.app',
                tone: '#2F7BFF'
            },
            {
                id: 'nathan-leadgate',
                title: 'Nathan Leadgate',
                category: 'Advisory & Consulting',
                poster: '/assets/dev/nathan-leadgate.jpg',
                video: '/assets/dev/nathan-leadgate.mp4',
                tags: ['HTML5', 'CSS3', 'Vanilla JS'],
                description: 'A premium website experience for an evidence-led advisory firm, redesigned to clarify its offering, showcase its diagnostic methodology, and create a stronger path toward client engagement.',
                link: 'https://nathan-redesign.vercel.app/',
                tone: '#5B1A9B'
            },
            {
                id: 'vo-photography',
                title: 'VO Photography',
                category: 'Photography Portfolio',
                poster: '/assets/dev/vo-photography.png',
                video: '/assets/dev/vo-photography.mp4',
                tags: ['Next.js', 'Tailwind', 'Framer Motion'],
                description: 'A stunning photography portfolio designed to showcase visual works with immersive galleries and smooth transitions.',
                link: 'https://vophotography.vercel.app',
                tone: '#C08A3E'
            },
            {
                id: 'storyflow',
                title: 'StoryFlow Agency',
                category: 'Creative Agency',
                poster: '/assets/dev/storyflow.png',
                video: '/assets/dev/storyflow.mp4',
                tags: ['Next.js', 'Framer Motion', 'Tailwind'],
                description: 'A comprehensive digital agency platform designed to elevate brand narratives. Features immersive storytelling elements and a modern, fluid user interface.',
                link: 'https://storyflowagency.vercel.app',
                tone: '#1D1D1F'
            },
            {
                id: 'whiskey-fix',
                title: 'Whiskey Fix Band',
                category: 'Music & Entertainment',
                poster: '/assets/dev/whiskey-fix.png',
                video: '/assets/dev/whiskey-fix.mp4',
                tags: ['Next.js', 'Tailwind', 'Framer Motion'],
                description: 'The official digital presence for Whiskey Fix Band. A responsive platform connecting fans with music, tour schedules, and exclusive content.',
                link: 'https://whiskeyfixband.vercel.app',
                tone: '#D97706'
            }
        ];

        const hostOf = (url) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');

        // A browser window around each build: traffic lights and the real
        // address, so it reads as a live site at a glance. The recording
        // only loads once someone hovers, so the page stays light.
        const DevProjectCard = ({ project, featured = false, onOpen }) => {
            const videoRef = useRef(null);
            const [playing, setPlaying] = useState(false);
            const canHover = typeof window !== 'undefined'
                && window.matchMedia('(hover: hover) and (pointer: fine)').matches
                && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

            const start = () => {
                if (!canHover || !videoRef.current) return;
                const v = videoRef.current;
                if (!v.src) v.src = project.video;
                v.play().then(() => setPlaying(true)).catch(() => { });
            };
            const stop = () => {
                const v = videoRef.current;
                if (!v) return;
                v.pause();
                setPlaying(false);
            };

            return (
                <article
                    className="group card p-3 md:p-4 h-full flex flex-col"
                    onMouseEnter={start}
                    onMouseLeave={stop}
                >
                    <button
                        type="button"
                        onClick={() => onOpen(project.id)}
                        aria-label={`Watch the ${project.title} walkthrough`}
                        className="block w-full text-left rounded-[20px] overflow-hidden bg-sunk ring-1 ring-rule focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focusring"
                    >
                        {/* Window chrome */}
                        <div className="flex items-center gap-3 px-4 h-10 bg-surface border-b border-rule">
                            <span className="flex gap-1.5 shrink-0" aria-hidden="true">
                                <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]"></span>
                                <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]"></span>
                                <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]"></span>
                            </span>
                            <span className="flex-1 min-w-0 flex justify-center">
                                <span className="max-w-full truncate rounded-md bg-sunk px-3 py-0.5 text-[12px] text-muted font-mono">
                                    {hostOf(project.link)}
                                </span>
                            </span>
                            <span className="w-[42px] shrink-0" aria-hidden="true"></span>
                        </div>

                        <div className={`relative overflow-hidden ${featured ? 'aspect-[16/9]' : 'aspect-[16/10]'}`}>
                            <img
                                src={project.poster}
                                alt=""
                                loading="lazy"
                                decoding="async"
                                className={`absolute inset-0 w-full h-full object-cover object-top transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02] ${playing ? 'opacity-0' : 'opacity-100'}`}
                            />
                            <video
                                ref={videoRef}
                                muted
                                loop
                                playsInline
                                preload="none"
                                aria-hidden="true"
                                className={`absolute inset-0 w-full h-full object-cover object-top no-dim transition-opacity duration-500 ${playing ? 'opacity-100' : 'opacity-0'}`}
                            />
                            <span className={`absolute left-4 bottom-4 inline-flex items-center gap-2 rounded-full bg-black/60 backdrop-blur-md text-white pl-2 pr-3.5 py-1.5 text-[13px] font-medium transition-all duration-300 ${playing ? 'opacity-0 translate-y-1' : 'opacity-100'}`}>
                                <span className="grid place-items-center w-6 h-6 rounded-full bg-white text-black"><Play size={10} /></span>
                                Watch walkthrough
                            </span>
                        </div>
                    </button>

                    <div className={`flex-1 flex flex-col px-2 md:px-3 pt-5 pb-2 ${featured ? 'md:grid md:grid-cols-[1fr_1.2fr] md:gap-10' : ''}`}>
                        <div>
                            <p className="inline-flex items-center gap-2 text-[13px] font-medium text-muted">
                                <span className="w-2 h-2 rounded-full" style={{ background: project.tone }}></span>
                                {project.category}
                            </p>
                            <h3 className={`mt-2 font-semibold tracking-[-0.025em] text-ink ${featured ? 'text-3xl md:text-5xl' : 'text-2xl md:text-[28px]'}`}>
                                {project.title}
                            </h3>
                        </div>
                        <div className="flex-1 flex flex-col">
                            <p className={`text-[15px] md:text-base text-body leading-relaxed ${featured ? 'mt-3 md:mt-1' : 'mt-3'}`}>{project.description}</p>
                            <div className="flex flex-wrap items-center justify-between gap-3 mt-auto pt-5">
                                <ul className="flex flex-wrap gap-1.5" aria-label="Built with">
                                    {project.tags.map((tag) => (
                                        <li key={tag} className="rounded-full bg-sunk px-2.5 py-1 text-[12px] font-medium text-body-strong">{tag}</li>
                                    ))}
                                </ul>
                                <a
                                    href={project.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:opacity-60 transition-opacity"
                                >
                                    Visit live site <ArrowUpRight size={14} />
                                    <span className="sr-only">(opens {project.title} in a new tab)</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </article>
            );
        };

        // Full player. Click-to-open is a user gesture, so it can autoplay
        // with sound where a recording has any. Esc, the backdrop and the
        // close button all dismiss it; arrows step through the builds.
        const DevPlayer = ({ index, onClose, onStep }) => {
            const project = DEV_PROJECTS[index];
            const closeRef = useRef(null);
            const videoRef = useRef(null);

            // Try with sound first (opening the player was a click); if the
            // browser still refuses, play muted rather than sit on a poster.
            useEffect(() => {
                const v = videoRef.current;
                if (!v) return;
                v.muted = false;
                v.play().catch(() => {
                    v.muted = true;
                    v.play().catch(() => { });
                });
            }, [index]);

            useEffect(() => {
                const previous = document.activeElement;
                const { overflow } = document.body.style;
                document.body.style.overflow = 'hidden';
                closeRef.current && closeRef.current.focus();
                return () => {
                    document.body.style.overflow = overflow;
                    if (previous && previous.focus) previous.focus({ preventScroll: true });
                };
            }, []);

            useEffect(() => {
                const onKey = (event) => {
                    if (event.key === 'Escape') onClose();
                    if (event.key === 'ArrowRight') onStep(1);
                    if (event.key === 'ArrowLeft') onStep(-1);
                };
                window.addEventListener('keydown', onKey);
                return () => window.removeEventListener('keydown', onKey);
            }, [onClose, onStep]);

            return (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={`${project.title} walkthrough`}
                    className="fixed inset-0 z-[90] flex items-center justify-center p-3 md:p-8 bg-black/75 backdrop-blur-md animate-[devfade_200ms_ease-out]"
                    onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
                >
                    <div className="w-full max-w-6xl max-h-full flex flex-col rounded-[28px] bg-surface overflow-hidden shadow-2xl">
                        <div className="flex items-center gap-3 px-4 md:px-5 h-14 border-b border-rule shrink-0">
                            <span className="flex gap-1.5 shrink-0" aria-hidden="true">
                                <span className="w-3 h-3 rounded-full bg-[#FF5F57]"></span>
                                <span className="w-3 h-3 rounded-full bg-[#FEBC2E]"></span>
                                <span className="w-3 h-3 rounded-full bg-[#28C840]"></span>
                            </span>
                            <span className="flex-1 min-w-0 truncate text-center text-[13px] font-mono text-muted">{hostOf(project.link)}</span>
                            <button
                                ref={closeRef}
                                type="button"
                                onClick={onClose}
                                aria-label="Close"
                                className="grid place-items-center w-9 h-9 rounded-full bg-sunk hover:bg-rule transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-focusring"
                            >
                                <X size={16} />
                            </button>
                        </div>

                        <div className="bg-black flex items-center justify-center min-h-0">
                            <video
                                key={project.id}
                                ref={videoRef}
                                src={project.video}
                                poster={project.poster}
                                controls
                                playsInline
                                className="w-full max-h-[62vh] object-contain no-dim"
                            />
                        </div>

                        <div className="px-5 md:px-7 py-5 flex flex-col md:flex-row md:items-center gap-4 md:gap-8 shrink-0">
                            <div className="flex-1 min-w-0">
                                <p className="inline-flex items-center gap-2 text-[13px] font-medium text-muted">
                                    <span className="w-2 h-2 rounded-full" style={{ background: project.tone }}></span>
                                    {project.category} · {index + 1} of {DEV_PROJECTS.length}
                                </p>
                                <h3 className="text-2xl font-semibold tracking-[-0.025em] mt-1">{project.title}</h3>
                                <p className="text-[15px] text-body leading-relaxed mt-1 line-clamp-2">{project.description}</p>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                                <button type="button" onClick={() => onStep(-1)} aria-label="Previous build" className="grid place-items-center w-11 h-11 rounded-full bg-sunk hover:bg-rule transition-colors">
                                    <ArrowLeft size={16} />
                                </button>
                                <button type="button" onClick={() => onStep(1)} aria-label="Next build" className="grid place-items-center w-11 h-11 rounded-full bg-sunk hover:bg-rule transition-colors">
                                    <ArrowRight size={16} />
                                </button>
                                <a href={project.link} target="_blank" rel="noopener noreferrer" className="pill-btn pill-btn-solid">
                                    Visit live site <ArrowUpRight size={16} />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            );
        };

        const CopyGlyph = (p) => <LineIcon size={13} {...p}><rect x="8" y="8" width="12" height="12" rx="2.5" /><path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8" /></LineIcon>;
        const ArrowUpGlyph = (p) => <LineIcon size={14} {...p}><path d="M12 19V5" /><path d="M6 11l6-6 6 6" /></LineIcon>;

        // CONTACT STUDIO
        // A letter waiting to be written. When the card scrolls into view the
        // letter slides up out of its envelope once; after that it only moves
        // on hover. Everything here is decoration on top of one instruction:
        // send an email.
        const ContactStudio = ({ socials }) => {
            const [artRef, opened] = useInView(0.35);
            const [copied, setCopied] = useState(false);
            const copyTimer = useRef(null);
            useEffect(() => () => clearTimeout(copyTimer.current), []);

            const copyEmail = async () => {
                try {
                    await navigator.clipboard.writeText(CONTACT_EMAIL);
                    setCopied(true);
                    clearTimeout(copyTimer.current);
                    copyTimer.current = setTimeout(() => setCopied(false), 2400);
                } catch (e) {
                    setCopied(false);
                }
            };

            return (
                <>
                    <div className={`contact-studio ${opened ? 'is-open' : ''}`}>
                        <p className="contact-eyebrow"><Sparkle size={17} /> Your next chapter</p>

                        <div className="contact-composition">
                            <div className="contact-copy">
                                <h2 className="contact-headline">
                                    <span>Got an idea?</span>
                                    <span>Let’s say</span>
                                    <span className="contact-hello">
                                        hello.
                                        <svg viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true">
                                            <path className="contact-hello-line" d="M3 8C40 3 90 2 197 6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" pathLength="1" />
                                        </svg>
                                    </span>
                                </h2>
                                <p className="contact-description">
                                    Open to product design roles, frontend work, and selected startup projects. Send a message and I’ll reply.
                                </p>
                                <div className="contact-actions">
                                    <a href={`mailto:${CONTACT_EMAIL}`} className="contact-send">
                                        <EnvelopeGlyph /> Send an email <ArrowUpRight size={16} />
                                    </a>
                                    <div className="contact-email-line">
                                        <a href={`mailto:${CONTACT_EMAIL}`} className="contact-email">{CONTACT_EMAIL}</a>
                                        <button type="button" className="contact-copy-btn" onClick={copyEmail}>
                                            <CopyGlyph /> {copied ? 'Copied' : 'Copy'}
                                        </button>
                                    </div>
                                    <p className="contact-copy-status" aria-live="polite">{copied ? 'Email address copied.' : ''}</p>
                                </div>
                            </div>

                            <div ref={artRef} className="contact-art" aria-hidden="true">
                                <svg className="contact-envelope-back" viewBox="0 0 420 360">
                                    <path d="M24 168L210 52L396 168Z" fill="var(--envelope-fold)" stroke="var(--envelope-edge)" strokeLinejoin="round" />
                                    <rect x="24" y="160" width="372" height="190" rx="18" fill="var(--envelope-back)" stroke="var(--envelope-edge)" />
                                </svg>
                                <div className="contact-letter">
                                    <div className="contact-letter-top">
                                        <span>TO: PRAISE A.<br />LAGOS, NG</span>
                                        <span className="contact-stamp"><img src="/assets/about/story-closing-portrait-sm.jpg" alt="" loading="lazy" decoding="async" /></span>
                                    </div>
                                    <p className="contact-letter-greeting">Hi Praise,</p>
                                    <p className="contact-letter-message">
                                        <span>I have an idea</span>
                                        <span>and I’d love your help…</span>
                                    </p>
                                    <div className="contact-letter-lines"></div>
                                </div>
                                <svg className="contact-envelope-front" viewBox="0 0 420 360">
                                    <path d="M24 176L210 276L396 176V332Q396 350 378 350H42Q24 350 24 332Z" fill="var(--envelope-front)" stroke="var(--envelope-edge)" strokeLinejoin="round" />
                                    <path d="M28 346L168 246M392 346L252 246" fill="none" stroke="var(--envelope-edge)" />
                                </svg>
                                <div className="contact-seal">PA<span>With care</span></div>
                            </div>
                        </div>

                        <div className="contact-social-bar">
                            <div className="contact-chat">
                                <span>Prefer a quick chat?</span>
                                <a href="https://wa.me/2347089552811" target="_blank" rel="noopener noreferrer" className="contact-whatsapp">
                                    <span></span> WhatsApp · +234 708 955 2811 <ArrowUpRight size={12} />
                                </a>
                            </div>
                            <div className="contact-socials">
                                {socials.map(({ href, label, Icon, bg }) => (
                                    <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="contact-social">
                                        <span className="contact-social-icon" style={{ background: bg }}><Icon size={14} /></span>
                                        {label}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="contact-colophon">
                        <span>© 2025 Praise Akinde. Designed and built by hand.</span>
                        <button
                            type="button"
                            className="contact-back-top"
                            onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}
                        >
                            Back to top <ArrowUpGlyph />
                        </button>
                    </div>
                </>
            );
        };

        const WORK_CATEGORIES = [
            { id: 'apps', label: 'Web/Mobile App' },
            { id: 'websites', label: 'Websites' }
        ];

        const WorkCategoryTabs = ({ selected, onSelect }) => {
            const tabsRef = useRef([]);

            const onKeyDown = (event, index) => {
                let next;
                if (event.key === 'ArrowRight') next = (index + 1) % WORK_CATEGORIES.length;
                else if (event.key === 'ArrowLeft') next = (index - 1 + WORK_CATEGORIES.length) % WORK_CATEGORIES.length;
                else if (event.key === 'Home') next = 0;
                else if (event.key === 'End') next = WORK_CATEGORIES.length - 1;
                else return;

                event.preventDefault();
                onSelect(WORK_CATEGORIES[next].id);
                tabsRef.current[next]?.focus();
            };

            return (
                <div className="work-tabs self-start lg:self-auto" role="tablist" aria-label="Work category">
                    {WORK_CATEGORIES.map(({ id, label }, index) => (
                        <button
                            key={id}
                            ref={(node) => { tabsRef.current[index] = node; }}
                            type="button"
                            role="tab"
                            id={`work-tab-${id}`}
                            aria-controls={`work-panel-${id}`}
                            aria-selected={selected === id}
                            tabIndex={selected === id ? 0 : -1}
                            className="work-tab"
                            onClick={() => onSelect(id)}
                            onKeyDown={(event) => onKeyDown(event, index)}
                        >
                            {label}
                        </button>
                    ))}
                </div>
            );
        };

        const Portfolio = () => {
            const [devOpen, setDevOpen] = useState(null);
            const [workCategory, setWorkCategory] = useState(() => window.location.hash === '#builds' ? 'websites' : 'apps');
            const theme = useTheme();
            const [activeSection, setActiveSection] = useState('home');
            const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

            // The URL is the state. Initialised from location so a pasted or
            // refreshed /work/ewave/full renders that view directly.
            const [route, setRoute] = useState(() => parseRoute(window.location.pathname));

            // Scroll work queued for after the next paint: either a restored
            // position (back/forward) or a mapped section (version switch).
            const pendingScroll = useRef(null);
            const headingRef = useRef(null);
            const isFirstRender = useRef(true);

            // Derived so the existing view conditionals keep reading naturally.
            const currentView = route.name === 'work' ? route.slug : route.name;

            // The scroll engine in <head> owns first-load position and has been
            // retrying since parse time against a document that had no height.
            // Now that React has put real content in, nudge it once; the shared
            // ResizeObserver handles the rest as Tailwind and the fonts land.
            useEffect(() => {
                window.__scroll.start();
            }, []);

            const navigate = (next, options = {}) => {
                if (sameRoute(next, route) && !options.force) return;

                // A slow first-load restore must not yank someone who has
                // already moved on.
                window.__scroll.cancel();

                // Remember where the reader was on the entry being left, so
                // Back returns them to it rather than to the top.
                window.history.replaceState(
                    {
                        ...(window.history.state || {}),
                        scrollY: window.scrollY,
                        path: window.location.pathname
                    },
                    ''
                );

                const path = routeToPath(next);
                const state = { scrollY: 0, path };
                if (options.replace) window.history.replaceState(state, '', path);
                else window.history.pushState(state, '', path);

                // `??` not `!== undefined`: sectionAtViewportTop() returns null
                // when the reader is above the first mapped section, and null
                // used to fall through both branches of the route effect, so
                // switching Short/Full from the hero scrolled nowhere at all.
                pendingScroll.current = options.scroll ?? 0;
                setRoute(next);
                if (mobileMenuOpen) setMobileMenuOpen(false);
            };

            useEffect(() => {
                const onPopState = (event) => {
                    const restored = event.state && typeof event.state.scrollY === 'number'
                        ? event.state.scrollY
                        : 0;
                    pendingScroll.current = restored;
                    setRoute(parseRoute(window.location.pathname));
                };
                window.addEventListener('popstate', onPopState);
                return () => window.removeEventListener('popstate', onPopState);
            }, []);

            // Apply queued scroll and per-route metadata after the new view
            // has painted. Two frames: one for React's commit, one for layout.
            useEffect(() => {
                applyRouteMeta(route, projects);

                const target = pendingScroll.current;
                pendingScroll.current = null;

                const first = isFirstRender.current;

                const run = () => {
                    if (route.name === 'home' && window.location.hash === '#builds') {
                        // Existing links to Builds now open Websites in Selected Work.
                        setWorkCategory('websites');
                        window.__scroll.cancel();
                        setActiveSection('work');
                        document.getElementById('work')?.scrollIntoView();
                    } else if (first) {
                        // Reload: the head engine already has the saved offset
                        // and is mid-retry. Asserting a position here would
                        // fight it.
                        window.__scroll.start();
                    } else if (typeof target === 'string') {
                        window.__scroll.cancel();
                        if (!scrollToSection(target)) window.scrollTo(0, 0);
                    } else {
                        window.__scroll.cancel();
                        const y = typeof target === 'number' ? target : 0;
                        // Back/forward through the engine rather than a bare
                        // scrollTo: landing on a long case study mounts ~80
                        // reveals and the document is still short two frames in,
                        // so a deep offset would be clamped.
                        if (y > 0) window.__scroll.restoreTo(y, { budget: 1500 });
                        else window.scrollTo(0, 0);
                    }
                    // Tell assistive tech where we landed, without stealing
                    // focus on the very first paint.
                    if (!first && headingRef.current) {
                        headingRef.current.focus({ preventScroll: true });
                    }
                    isFirstRender.current = false;
                };

                const frame = requestAnimationFrame(() => requestAnimationFrame(run));
                return () => cancelAnimationFrame(frame);
            }, [route]);

            useEffect(() => {
                if (route.name !== 'home') return;
                let frame;
                const onHashChange = () => {
                    if (window.location.hash !== '#builds') return;
                    setWorkCategory('websites');
                    setActiveSection('work');
                    window.__scroll.cancel();
                    frame = requestAnimationFrame(() => document.getElementById('work')?.scrollIntoView());
                };
                window.addEventListener('hashchange', onHashChange);
                return () => {
                    window.removeEventListener('hashchange', onHashChange);
                    cancelAnimationFrame(frame);
                };
            }, [route.name]);

            const selectWorkCategory = (category) => {
                setWorkCategory(category);
                if (window.location.hash === '#builds') {
                    window.history.replaceState(window.history.state, '', `${window.location.pathname}#work`);
                }
            };

            // Expanded Data
            const projects = [
                {
                    // Renders through <AureviaCaseStudy>, so the grid only
                    // needs what the card itself shows.
                    id: "aurevia",
                    title: "Aurevia",
                    desc: "An adviser workspace for French wealth managers. Self-initiated, designed in French and English.",
                    outcome: "7 screens · 2 languages · Brand, system and prototype",
                    image: "/assets/work/aurevia/cs-01-hero.jpg",
                    year: "2026",
                    role: "Solo Product Designer",
                    client: "Self-initiated, fictional",
                    timeline: "2026"
                },
                {
                    // Ewave renders through <EwaveCaseStudy>, not the generic
                    // <CaseStudy>, so it only needs what the work grid reads.
                    id: "ewave",
                    outcome: "$100K+ processed · 200+ users · 85% returning",
                    title: "Ewave",
                    desc: "A stablecoin financial product, from redesign to a live beta moving real money",
                    image: "/assets/ewave/hero.jpg",
                    imageWebp: "/assets/ewave/hero.webp",
                    year: "2025",
                    role: "Sole Product Designer",
                    client: "Ewave Finance",
                    timeline: "Jul 2025 - Present"
                },
                {
                    // Also renders through its own component, not <CaseStudy>.
                    id: "mindwell",
                    outcome: "SUS 87.7 · researched, designed, built and tested solo",
                    title: "MindWell",
                    desc: "A private AI wellness companion for university students. Researched, designed, built and tested solo",
                    image: "/assets/mindwell/hero.jpg",
                    imageWebp: "/assets/mindwell/hero.webp",
                    year: "2025",
                    role: "Product Designer · UX Researcher · AI-assisted Developer",
                    client: "Self-initiated",
                    timeline: "Solo"
                },
                {
                    id: "swiftconnect",
                    outcome: "Adopted by the founders",
                    title: "SwiftConnect",
                    desc: "One fintech product serving vendors and everyday users, without splitting in two",
                    longDesc: "SwiftConnect started as a utility for vendors: a tool for buying and reselling airtime and data and paying utility bills at a margin. It worked, but it only spoke to one kind of user. Working closely with the founders, I was brought in to expand it into a product that everyday people could use too, without losing the vendors it was built for. I designed the new experience from scratch, as a full Nigerian fintech app.",
                    path: "./work/swiftconnect",
                    image: "/assets/swiftconnect_banner.png",
                    year: "2024",
                    role: "Product Designer & AI-Native Frontend Developer",
                    client: "Swift Connect",
                    timeline: "Aug - Dec 2024",
                    challenge: "The same action, buying airtime or paying a bill, now had to serve two very different people. A vendor doing it in bulk, many times a day, for profit. And a regular person doing it once, for themselves. The risk was obvious: build for both and the product splits into two. My job was to hold it together as one product across the mobile and web apps, while adding features to each, without making either user feel like the design was meant for someone else.",
                    solution: "The insight that unlocked it: vendors and consumers do the same thing, just at different speeds. Vendors need repetition to be fast. Consumers need a single action to be clear. So I built one flow, not two, and let the same screens serve both intents. Fast repeats for vendors never got in the way of a clean one-off for consumers. From there I extended those patterns across mobile, web, and the landing page so the product felt like one thing everywhere.",
                    impact: "The redesign reframed SwiftConnect from a narrow vendor tool into a fintech product that serves resellers and everyday users in one experience. One flow, one product, built to hold both without splitting apart.",
                    // New surfaces structure for tabs
                    surfaces: [
                        {
                            id: 'mobile',
                            label: 'Mobile App',
                            summary: 'Mobile was the primary surface. Most users, vendor and consumer alike, live on their phones, so this is where the core flows had to feel effortless first.',
                            images: [
                                '/assets/swiftconnect_mobile_1.png',
                                '/assets/swiftconnect_mobile_2.png',
                                '/assets/swiftconnect_mobile_3.png'
                            ]
                        },
                        {
                            id: 'web',
                            label: 'Web App',
                            summary: 'The web app carried the same patterns to a bigger screen, for users managing more at once.',
                            images: [
                                '/assets/swiftconnect_webapp_2.png',
                                '/assets/swiftconnect_webapp_3.png'
                            ]
                        },
                        {
                            id: 'landing',
                            label: 'Landing Page',
                            summary: 'The landing page introduced the product and set the tone before anyone signed in.',
                            images: [
                                '/assets/swiftconnect_landing_hero.png?v=3',
                                '/assets/swiftconnect_landing_2.png',
                                '/assets/swiftconnect_landing_3.png',
                                '/assets/swiftconnect_landing_4.png'
                            ]
                        }
                    ],
                    gallery: [] // Fallback/unused for this project now that surfaces exist
                },
                {
                    id: "washhub",
                    outcome: "In development",
                    title: "WashHub",
                    desc: "On-demand laundry, from a single scan to your doorstep.",
                    longDesc: "WashHub is a laundry service you reach by scanning a barcode, placed somewhere you already are, like a gym. The scan opens a web app in your browser, no download and no account wall to get started. From there you tell WashHub what you want washed, it gets picked up, and you track it until it comes back clean. I designed the experience from scratch as a web app built for that scan-and-go moment.",
                    path: "/work/washhub",
                    image: "/assets/washhub_banner.png",
                    prototypeLink: "https://www.figma.com/proto/65io0kqYq8c54rg7Ygi04n/Fadson?page-id=146%3A2873&node-id=146-3504&viewport=173%2C294%2C0.11&t=BlUOgwqLBCwkmlNM-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=146%3A3131",
                    year: "2025",
                    role: "Product Designer (sole)",
                    client: "WashHub",
                    timeline: "3 Months",
                    challenge: "Laundry services usually ask for too much before they give you anything: an app to download, an account to create, unclear pricing, and no real sense of where your clothes are once they leave your hands. That uncertainty is what makes people give up or keep calling to ask for updates. The job was to make the whole thing feel simple and visible, from the first scan to the moment it’s delivered.",
                    solution: "I designed WashHub around the full loop: scan, register your items, pick-up, and delivery, with tracking the whole way through. Because it opens straight from a barcode, the first screen had to make sense to someone who has never seen the product before. So the flow moves in clear steps, pricing is visible before you commit, and status is always in view so no one has to ask where their order is.",
                    solutionPoints: [
                        "Scan-to-site entry, no download and no account wall to start",
                        "Register clothes and choose what to wash in clear steps",
                        "Pricing visible before you confirm",
                        "Live status from pick-up through delivery",
                        "Designed from scratch as a web app for quick, mobile decisions"
                    ],
                    impact: "WashHub turns a chore into a few taps from a single scan. By making pricing clear and the order visible from pick-up to delivery, the design removes the uncertainty that usually makes laundry services frustrating, and keeps the whole loop in one simple place.",
                    gallery: [
                        "/assets/washhub_gallery_1.png",
                        "/assets/washhub_gallery_2.png",
                        "/assets/washhub_gallery_3.png"
                    ]
                },
                {
                    id: "greenwaste",
                    outcome: "Hackathon MVP · pitched to investors",
                    title: "Green Waste",
                    desc: "Sustainable waste management solution",
                    longDesc: "Led a hackathon project on sustainable waste management. Managed a cross-functional team of 10+, built an MVP, and pitched the project to investors.",
                    path: "/WORK/GreenWaste",
                    externalLink: "https://www.behance.net/gallery/192015371/Green-Waste-Management",
                    // Named so the card can say where the click goes, rather
                    // than letting a reader find out after they have left.
                    hostedOn: "Behance",
                    image: "/assets/greenwaste_banner.png",
                    year: "2023",
                    role: "Lead Product Designer & Design Engineer",
                    client: "Hackathon Project",
                    timeline: "Oct 2023 - Present",
                    challenge: "Waste management is often inefficient and lacks transparency. We needed a solution to incentivize recycling and provide clear data on waste disposal.",
                    solution: "Built an MVP that tracks waste disposal and rewards users for sustainable practices.",
                    solutionPoints: [
                        "MVP for sustainable waste management",
                        "Incentivized recycling program",
                        "Cross-functional team leadership"
                    ],
                    gallery: []
                }
            ];

            // Quotes are kept as arrays so each paragraph keeps its own break,
            // and the photos stay in the order the section reads.
            const testimonials = [
                ,
                {
                    name: "Oluwajuwon Yakubu",
                    role: "Co-Founder / CEO",
                    company: "Ewave",
                    photo: "/assets/testimonials/Oluwajuwon%20Yakubu.jpg",
                    quote: [
                        "Praise brought a rare combination of strong product thinking, design craft, and curiosity to Ewave. He was able to take complex fintech and stablecoin concepts and turn them into clear, intuitive user experiences.",
                        "What stood out most was his ability to think beyond the interface. He took the time to understand the product, challenge assumptions, and think through important details across onboarding, KYC, transfers, wallets, and security.",
                        "Praise has been a valuable part of the Ewave journey, and I’d confidently recommend him to any team looking for a product designer who combines creativity with strong product thinking."
                    ]
                },
                ,
                {
                    name: "Emmanuel (Olu) Adekuoroye",
                    role: "Product Manager",
                    company: "Sycamore.NG",
                    photo: "/assets/testimonials/Emmanuel%20(Olu)%20Adekuoroye.jpg",
                    quote: [
                        "I worked closely with Praise as a member of a team I managed, and he consistently stood out for his creativity, resilience, and exceptional work ethic. Praise approaches problems with depth and originality, grounding his ideas in thorough research and articulating his decisions with clarity and confidence. He takes ownership of his work, remains solution-focused even under pressure, and adds real value to every project he is part of. Any team would be fortunate to have Praise, and I recommend him without reservation."
                    ]
                },
                ,
                {
                    name: "Olaoluwa Abiola",
                    role: "Founder",
                    company: "SwiftConnect",
                    photo: "/assets/testimonials/Olaoluwa%20Abiola.jpg",
                    quote: [
                        "Mr Praise handled the UI/UX design for our telecommunication app, SwiftConnect, and he did a solid job. The interface was clean, easy to understand, and well structured, making it simple for users to navigate the app without confusion. He paid close attention to layout, flow, and usability, which helped the app feel smooth and practical.",
                        "He was responsive to feedback and made improvements as needed throughout the process. His consistency and attention to detail added real value to the app and improved its overall user experience. His contribution played an important role in shaping the final look and feel of the SwiftConnect app."
                    ]
                },
                {
                    name: "Timothy Ayodele",
                    role: "Founder",
                    company: "Reni Technologies Ltd.",
                    photo: "/assets/testimonials/Timothy%20Ayodele.jpg",
                    quote: [
                        "Praise is a creative designer. We have worked together and I can attest to his ability to solve problems, ask quality questions and provide progressive perspectives to problems from a designers angle.",
                        "I recommend him for all opportunities in this domain."
                    ]
                }
            ];

            // The two current roles. Kept in step with the resume page so the
            // same facts don't appear twice on the site with different numbers.
            const experience = [
                { company: "Ewave Finance", role: "Founding Product Designer", period: "Jul 2025 - Present", desc: "Lead end-to-end product design for a stablecoin-powered neobank, partnering directly with the founder from discovery through beta launch. Contributed to a beta platform that has processed over $100K in transactions." },
                { company: "TechCrush", role: "UI/UX Design Lead Tutor", period: "Oct 2024 - Present", desc: "Mentored 3,000+ aspiring product designers across multiple UI/UX bootcamp cohorts, leading curriculum delivery and reviewing thousands of student capstone projects." }
            ];

            // Projects that leave the site keep doing so; everything else is
            // now a real in-site URL.
            const projectHref = (id) => {
                const project = projects.find(p => p.id === id);
                if (project && project.externalLink) return project.externalLink;
                if (project && project.path && project.path.startsWith('http')) return project.path;
                return routeToPath({ name: 'work', slug: id, variant: 'short' });
            };

            const isExternalProject = (id) => {
                const project = projects.find(p => p.id === id);
                return Boolean(
                    (project && project.externalLink) ||
                    (project && project.path && project.path.startsWith('http'))
                );
            };

            const handleProjectClick = (id, event) => {
                if (isExternalProject(id)) return; // let the anchor open it
                // Preserve the browser's own modifier behaviour on links.
                if (event && (event.metaKey || event.ctrlKey || event.shiftKey || event.button === 1)) return;
                if (event) event.preventDefault();
                navigate({ name: 'work', slug: id, variant: 'short' });
            };

            const handleNextProject = (currentId) => {
                const currentIndex = projects.findIndex(p => p.id === currentId);
                const nextIndex = (currentIndex + 1) % projects.length;
                const next = projects[nextIndex];
                if (isExternalProject(next.id)) {
                    window.open(projectHref(next.id), '_blank', 'noopener');
                    return;
                }
                navigate({ name: 'work', slug: next.id, variant: 'short' });
            };

            const handleResumeClick = () => navigate({ name: 'resume' });
            const handleAboutClick = () => navigate({ name: 'about' });

            // Used by every in-site link: keeps real href semantics (middle
            // click, copy link address, open in new tab) while routing
            // client-side on a plain click.
            const linkProps = (targetRoute, options = {}) => ({
                href: routeToPath(targetRoute),
                onClick: (event) => {
                    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button === 1) return;
                    event.preventDefault();
                    navigate(targetRoute, options);
                }
            });

            const handleNavClick = (section, event) => {
                if (event) {
                    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button === 1) return;
                    event.preventDefault();
                }

                if (section === 'writing') {
                    window.open('https://medium.com/@akindepraise5', '_blank', 'noopener');
                    if (mobileMenuOpen) setMobileMenuOpen(false);
                    return;
                }

                if (section === 'about' || section === 'resume') {
                    setActiveSection(section);
                    navigate({ name: section });
                    return;
                }

                // Work and Contact are sections of the home page, so they route
                // home first and then scroll once that view exists.
                setActiveSection(section);
                if (mobileMenuOpen) setMobileMenuOpen(false);

                const scrollToTarget = () => {
                    if (section === 'home') {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                        return;
                    }
                    const element = document.getElementById(section);
                    if (element) element.scrollIntoView({ behavior: 'smooth' });
                };

                if (route.name !== 'home') {
                    navigate({ name: 'home' });
                    setTimeout(scrollToTarget, 120);
                    return;
                }
                scrollToTarget();
            };

            // Nav entries that are their own page get a real anchor; the ones
            // that scroll within the home page stay buttons, because that is
            // what they actually do.
            const navHref = (item) => {
                const key = item.toLowerCase();
                if (key === 'writing') return 'https://medium.com/@akindepraise5';
                if (key === 'about') return '/about';
                if (key === 'resume') return '/resume';
                return route.name === 'home' ? `#${key}` : `/#${key}`;
            };

            const currentProjectData = projects.find(p => p.id === currentView);

            const onWorkRoute = route.name === 'work';
            const navItems = ['Work', 'Resume', 'About', 'Writing', 'Contact'];
            const isNavActive = (key) => {
                const isCurrentPage = (key === 'about' || key === 'resume') && route.name === key;
                return isCurrentPage || (activeSection === key && route.name === 'home');
            };

            // Company -> project tone, so a testimonial wears the colour of
            // the work it talks about.
            const toneForCompany = (company) => ({
                Ewave: 'tone-ewave',
                SwiftConnect: 'tone-swiftconnect'
            }[company] || 'tone-neutral');

            const socials = [
                { href: 'https://www.linkedin.com/in/akindepraise/', label: 'LinkedIn', Icon: LinkedinLogo, bg: '#0A66C2' },
                { href: 'https://x.com/akindepraise_', label: 'X', Icon: XLogo, bg: '#111111' },
                { href: 'https://www.behance.net/akindepraise_', label: 'Behance', Icon: BehanceLogo, bg: '#1769FF' },
                { href: 'https://dribbble.com/akindepraise_', label: 'Dribbble', Icon: DribbbleLogo, bg: '#EA4C89' },
                { href: 'https://www.tiktok.com/@akindepraise_', label: 'TikTok', Icon: TiktokLogo, bg: '#1D1D1F' },
                { href: 'https://t.me/madebychosen1', label: 'Telegram', Icon: TelegramLogo, bg: '#26A5E4' }
            ];

            return (
                <div className="min-h-screen">
                    <CustomCursor />

                    <a
                        href="#main"
                        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-inverse focus:text-on-inverse focus:px-4 focus:py-2 focus:rounded-full focus:text-sm"
                    >
                        Skip to content
                    </a>

                    {/* FLOATING PILL NAV
                        One bar for every breakpoint. Case studies carry their
                        own floating bar (back, title, length), so this one
                        steps aside there rather than stacking two headers. */}
                    {!onWorkRoute && (
                        <header className="fixed top-4 inset-x-0 z-50 flex justify-center px-4 pointer-events-none">
                            <div className="pointer-events-auto flex items-center gap-1 rounded-full glass shadow-[var(--shadow-bar)] ring-1 ring-rule p-1.5">
                                <a
                                    {...linkProps({ name: 'home' })}
                                    aria-label="Praise Akinde, home"
                                    className="flex items-center gap-2.5 rounded-full pr-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focusring"
                                >
                                    <img
                                        src="/assets/about/story-closing-portrait-sm.jpg"
                                        alt=""
                                        width="34"
                                        height="34"
                                        className="w-[34px] h-[34px] rounded-full object-cover object-top no-dim"
                                    />
                                    <span className="hidden sm:inline text-sm font-semibold tracking-tight">Praise Akinde</span>
                                </a>

                                <nav className="hidden md:flex items-center gap-0.5" aria-label="Main">
                                    {navItems.map((item) => {
                                        const key = item.toLowerCase();
                                        const active = isNavActive(key);
                                        const isCurrentPage = (key === 'about' || key === 'resume') && route.name === key;
                                        return (
                                            <a
                                                key={item}
                                                href={navHref(item)}
                                                onClick={(event) => handleNavClick(key, event)}
                                                aria-current={isCurrentPage ? 'page' : undefined}
                                                {...(item === 'Writing' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                                className={`inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focusring ${active ? 'bg-inverse text-on-inverse' : 'text-muted hover:text-ink hover:bg-sunk'}`}
                                            >
                                                {item}
                                                {item === 'Writing' && <ArrowUpRight size={11} className="opacity-60" />}
                                            </a>
                                        );
                                    })}
                                </nav>

                                <span aria-hidden="true" className="hidden md:block w-px h-5 bg-rule mx-1.5"></span>

                                <ThemeSwitch
                                    compact
                                    choice={theme.choice}
                                    onSelect={theme.select}
                                    className="hidden md:block"
                                />

                                <button
                                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                    className="md:hidden ml-auto inline-flex items-center gap-2 rounded-full bg-inverse text-on-inverse pl-4 pr-3 py-2 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focusring"
                                    aria-expanded={mobileMenuOpen}
                                    aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                                >
                                    {mobileMenuOpen ? 'Close' : 'Menu'}
                                    {mobileMenuOpen ? <X size={16} /> : <List size={16} />}
                                </button>
                            </div>
                        </header>
                    )}

                    {/* MOBILE MENU: a sheet of rounded rows under the pill. */}
                    <div
                        inert={!mobileMenuOpen ? '' : undefined}
                        aria-hidden={!mobileMenuOpen}
                        className={`fixed inset-0 z-40 glass-ground pt-24 px-4 md:hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${mobileMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-6 opacity-0 pointer-events-none'}`}
                    >
                        <nav className="card p-2 flex flex-col" aria-label="Main">
                            {navItems.map((item) => (
                                <a
                                    key={item}
                                    href={navHref(item)}
                                    onClick={(event) => handleNavClick(item.toLowerCase(), event)}
                                    {...(item === 'Writing' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                    className="flex justify-between items-center rounded-[20px] px-5 py-4 text-2xl font-semibold tracking-tight hover:bg-sunk focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focusring"
                                >
                                    {item}
                                    <ArrowUpRight size={20} className="text-faint" />
                                </a>
                            ))}
                        </nav>
                        <div className="mt-6 card p-5 flex flex-wrap items-center justify-between gap-4">
                            <div className="flex gap-4 text-base font-medium">
                                <a href="https://x.com/akindepraise_" target="_blank" rel="noopener noreferrer">X</a>
                                <a href="https://www.linkedin.com/in/akindepraise/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                                <a href={`mailto:${CONTACT_EMAIL}`}>Email</a>
                            </div>
                            <ThemeSwitch compact choice={theme.choice} onSelect={theme.select} />
                        </div>
                    </div>

                    {/* MAIN CONTENT AREA */}
                    <main id="main" className={onWorkRoute ? '' : 'pt-24'}>
                        {/* Focus lands here on every route change so screen
                            reader users are told they've moved. */}
                        <span
                            ref={headingRef}
                            tabIndex={-1}
                            className="sr-only"
                            aria-live="polite"
                        >
                            {routeMeta(route, projects).title}
                        </span>


                        {/* CONDITIONAL RENDERING */}
                        {currentView === 'home' ? (
                            <>
                                {/* HERO
                                    Bold first clause, grey second, then a grey
                                    paragraph with small icon tiles set inline in
                                    the sentence. */}
                                <section id="home" className="pt-16 md:pt-24 pb-16 md:pb-24">
                                    <div className="max-w-6xl mx-auto px-5 md:px-8">
                                        <Reveal>
                                            <div className="max-w-[920px]">
                                                <h1 className="hero-in text-[44px] leading-[1.04] sm:text-6xl md:text-7xl lg:text-[88px] font-bold tracking-[-0.035em] text-ink">
                                                    I design things <span className="text-faint">and make them work.</span>
                                                </h1>

                                                <p className="hero-in mt-8 text-2xl md:text-[34px] leading-[1.28] font-semibold tracking-[-0.02em] text-faint max-w-[820px]" style={{ '--d': '90ms' }}>
                                                    I'm <span className="text-ink">Praise Akinde</span>, a product designer{' '}
                                                    <span className="inline-tile" style={{ background: '#FF8A1F' }} aria-hidden="true"><PenNib /></span>{' '}
                                                    and design engineer{' '}
                                                    <span className="inline-tile" style={{ background: '#2F7BFF' }} aria-hidden="true"><CodeGlyph /></span>{' '}
                                                    turning business challenges{' '}
                                                    <span className="inline-tile" style={{ background: '#7B4DFF' }} aria-hidden="true"><Lightning /></span>{' '}
                                                    into intuitive and functional digital experiences{' '}
                                                    <span className="inline-tile" style={{ background: '#0FA968' }} aria-hidden="true"><Sparkle /></span>.
                                                </p>

                                                <div className="hero-in mt-10 flex flex-wrap items-center gap-3" style={{ '--d': '180ms' }}>
                                                    <button onClick={() => handleNavClick('work')} className="pill-btn pill-btn-solid">
                                                        View selected work <ArrowRight size={16} />
                                                    </button>
                                                    <button onClick={() => handleNavClick('contact')} className="pill-btn pill-btn-ghost">
                                                        Start a project <ArrowDownRight size={16} />
                                                    </button>
                                                </div>
                                            </div>
                                        </Reveal>

                                        {/* The proof, before anyone has to click. Every
                                            figure here is stated and sourced inside a
                                            case study. Big figure, quiet label beside it. */}
                                        <Reveal delay={120}>
                                            <div className="hero-proof hero-in mt-20 md:mt-28 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10" style={{ '--d': '260ms' }}>
                                                {[
                                                    { val: '$100K+', label: 'Processed through a live fintech beta', href: '/work/ewave' },
                                                    { val: '200+', label: 'Users on that beta, 85% returning', href: '/work/ewave' },
                                                    { val: '87.7', label: 'SUS on a product I designed and built', href: '/work/mindwell' },
                                                    { val: '4+ yrs', label: 'Shipping with startups', href: null }
                                                ].map((stat) => {
                                                    const inner = (
                                                        <>
                                                            <span className="block text-5xl md:text-6xl font-medium tracking-[-0.04em] text-ink tabular-nums leading-none">{stat.val}</span>
                                                            <span className="block mt-3 text-[15px] text-muted leading-snug max-w-[13rem]">{stat.label}</span>
                                                        </>
                                                    );
                                                    return stat.href ? (
                                                        <a key={stat.val} href={stat.href} className="block group hover:opacity-80 transition-opacity">{inner}</a>
                                                    ) : (
                                                        <div key={stat.val}>{inner}</div>
                                                    );
                                                })}
                                            </div>
                                        </Reveal>
                                    </div>
                                </section>

                                {/* One work section, with apps and websites in separate views. */}
                                <section id="work" className="py-16 md:py-24 scroll-mt-24">
                                    <div className="max-w-6xl mx-auto px-5 md:px-8">
                                        <Reveal>
                                            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-10 md:mb-14">
                                                <h2 className="text-4xl md:text-6xl font-semibold tracking-[-0.035em] text-ink">Selected Work</h2>
                                                <WorkCategoryTabs selected={workCategory} onSelect={selectWorkCategory} />
                                            </div>
                                        </Reveal>

                                        <div
                                            role="tabpanel"
                                            id="work-panel-apps"
                                            aria-labelledby="work-tab-apps"
                                            hidden={workCategory !== 'apps'}
                                            tabIndex={0}
                                            className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focusring"
                                        >
                                            {workCategory === 'apps' && (
                                                <div className="work-panel-in grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                                                    {projects.map((project, index) => (
                                                        <Reveal key={project.id} delay={(index % 2) * 100} className="h-full">
                                                            <a
                                                                href={projectHref(project.id)}
                                                                onClick={(event) => handleProjectClick(project.id, event)}
                                                                {...(isExternalProject(project.id) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                                                aria-label={`${project.title}: ${project.desc}${project.hostedOn ? `. Case study on ${project.hostedOn}, opens in a new tab` : ''}`}
                                                                className={`tone-${project.id} work-card group card tone-card block h-full p-4 md:p-5 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focusring`}
                                                            >
                                                                <div className="flex flex-col sm:flex-row items-start justify-between gap-2 sm:gap-4 px-2 pt-1 mb-4 min-h-[44px]">
                                                                    <span className="text-sm text-muted sm:whitespace-nowrap">{project.year} · {project.client}</span>
                                                                    {project.outcome && (
                                                                        <span className="hand text-[19px] md:text-xl leading-[1.1] text-left sm:text-right" style={{ color: 'var(--tone-ink)' }}>
                                                                            {project.outcome}
                                                                            <svg aria-hidden="true" viewBox="0 0 40 22" className="hidden sm:inline-block w-7 h-4 ml-1 -mb-1" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                                                                                <path d="M2 4c6 12 18 16 32 10" />
                                                                                <path d="M28 9l6 5-7 3" />
                                                                            </svg>
                                                                        </span>
                                                                    )}
                                                                </div>

                                                                <div className="px-3 md:px-8">
                                                                    <div className="work-preview aspect-[16/10] overflow-hidden rounded-[18px] bg-sunk shadow-[var(--shadow-media)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-3 group-hover:-rotate-1">
                                                                        <picture>
                                                                            {project.imageWebp && <source srcSet={project.imageWebp} type="image/webp" />}
                                                                            <img
                                                                                src={project.image}
                                                                                alt={project.title}
                                                                                loading="lazy"
                                                                                decoding="async"
                                                                                className="w-full h-full object-cover"
                                                                            />
                                                                        </picture>
                                                                    </div>
                                                                </div>

                                                                <div className="folder relative z-10 -mt-16">
                                                                    <div className="folder-tab" aria-hidden="true">
                                                                        <span className="folder-tab-body"></span>
                                                                        <svg className="folder-tab-slope" viewBox="0 0 44 22" preserveAspectRatio="none">
                                                                            <path d="M0 0C12 0 15 3 20 9.5C25 16 29 22 44 22H0Z" fill="currentColor" />
                                                                        </svg>
                                                                    </div>
                                                                    <div className="folder-pocket">
                                                                        <div className="flex items-start justify-between gap-4">
                                                                            <h3 className="text-2xl md:text-[28px] font-semibold tracking-[-0.025em]" style={{ color: 'var(--tone-ink)' }}>
                                                                                {project.title}
                                                                            </h3>
                                                                            <span
                                                                                className="shrink-0 w-10 h-10 rounded-full grid place-items-center transition-transform duration-300 group-hover:rotate-45"
                                                                                style={{ background: 'var(--tone-solid)', color: 'var(--tone-on)' }}
                                                                                aria-hidden="true"
                                                                            >
                                                                                <ArrowUpRight size={18} />
                                                                            </span>
                                                                        </div>
                                                                        <div className="h-px my-4" style={{ background: 'color-mix(in srgb, var(--tone) 28%, transparent)' }}></div>
                                                                        <p className="text-[15px] md:text-base text-body leading-relaxed">{project.desc}</p>
                                                                        {project.hostedOn && (
                                                                            <p className="mt-2 text-[13px] text-muted">
                                                                                Case study on {project.hostedOn}. Opens in a new tab.
                                                                            </p>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                            </a>
                                                        </Reveal>
                                                    ))}
                                                </div>
                                            )}
                                        </div>

                                        <div
                                            role="tabpanel"
                                            id="work-panel-websites"
                                            aria-labelledby="work-tab-websites"
                                            hidden={workCategory !== 'websites'}
                                            tabIndex={0}
                                            className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focusring"
                                        >
                                            {workCategory === 'websites' && (
                                                <div className="work-panel-in grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
                                                    {DEV_PROJECTS.map((project, i) => (
                                                        <Reveal key={project.id} delay={i === 0 ? 0 : ((i - 1) % 2) * 100} className={i === 0 ? 'md:col-span-2' : 'h-full'}>
                                                            <DevProjectCard project={project} featured={i === 0} onOpen={() => setDevOpen(i)} />
                                                        </Reveal>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </section>

                                {devOpen !== null && (
                                    <DevPlayer
                                        index={devOpen}
                                        onClose={() => setDevOpen(null)}
                                        onStep={(dir) => setDevOpen((cur) => (cur + dir + DEV_PROJECTS.length) % DEV_PROJECTS.length)}
                                    />
                                )}

                                {/* EXPERIENCE + APPROACH — bento. */}
                                <section className="py-16 md:py-24">
                                    <div className="max-w-6xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-5">
                                        <Reveal className="lg:col-span-7">
                                            <div className="card p-6 md:p-8 h-full">
                                                <div className="flex items-center justify-between gap-4 mb-6">
                                                    <h2 className="text-2xl md:text-3xl font-semibold tracking-[-0.025em]">Experience</h2>
                                                    <button onClick={handleResumeClick} className="pill-btn pill-btn-ghost !py-2 !px-4 !text-sm">
                                                        View Full Resume <ArrowRight size={14} />
                                                    </button>
                                                </div>
                                                <div className="space-y-3">
                                                    {experience.map((exp, i) => (
                                                        <div key={i} className="card-sunk p-5 md:p-6">
                                                            <div className="grid grid-cols-2 gap-x-6 gap-y-4 mb-4">
                                                                <div>
                                                                    <span className="label block mb-1">Company</span>
                                                                    <span className="text-[15px] font-semibold text-ink">{exp.company}</span>
                                                                </div>
                                                                <div>
                                                                    <span className="label block mb-1">Period</span>
                                                                    <span className="font-mono text-[13px] text-body-strong">{exp.period}</span>
                                                                </div>
                                                                <div className="col-span-2">
                                                                    <span className="label block mb-1">Position</span>
                                                                    <span className="text-[15px] text-ink">{exp.role}</span>
                                                                </div>
                                                            </div>
                                                            <p className="text-[15px] text-body leading-relaxed">{exp.desc}</p>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </Reveal>

                                        <div className="lg:col-span-5 grid gap-5">
                                            <Reveal delay={120}>
                                                <div className="card p-6 md:p-8 h-full">
                                                    <p className="label mb-5">Approach</p>
                                                    <p className="text-2xl md:text-[28px] font-semibold tracking-[-0.025em] leading-[1.25] text-ink">
                                                        I believe in design that serves a function.{' '}
                                                        <span className="text-faint">Stripping away the unnecessary to reveal the core value of a product.</span>
                                                    </p>
                                                    <p className="mt-6 text-[15px] text-body leading-relaxed">
                                                        My process is highly collaborative, often embedding directly with engineering teams to ensure the final product matches the vision.
                                                    </p>
                                                </div>
                                            </Reveal>
                                            <Reveal delay={200}>
                                                <div className="card p-6 md:p-8">
                                                    <p className="label mb-4">Tech Stack</p>
                                                    <div className="flex flex-wrap gap-2">
                                                        {['Figma', 'html', 'css', 'js', 'Tailwind', 'Framer', 'Illustrator', 'Photoshop'].map(tech => (
                                                            <span key={tech} className="chip !bg-sunk !shadow-none">{tech}</span>
                                                        ))}
                                                    </div>
                                                </div>
                                            </Reveal>
                                        </div>
                                    </div>
                                </section>

                                {/* TESTIMONIALS — white cards in a masonry. */}
                                <section id="testimonials" className="py-16 md:py-24">
                                    <div className="max-w-6xl mx-auto px-5 md:px-8">
                                        <Reveal>
                                            <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4 mb-10 md:mb-14">
                                                <div>
                                                    <p className="label mb-4">Testimonials</p>
                                                    <h2 className="text-4xl md:text-6xl font-semibold tracking-[-0.035em]">People I’ve built with</h2>
                                                </div>
                                                <span className="hand text-2xl text-muted">Founders / Product Leads</span>
                                            </div>
                                        </Reveal>

                                        {/* Columns rather than a grid: the quotes are very
                                            different lengths, and this lets each card end
                                            where its quote ends. */}
                                        <div className="lg:columns-2 lg:gap-5 [&>div]:break-inside-avoid">
                                            {testimonials.map((t, i) => (
                                                <Reveal key={t.name} delay={i * 80}>
                                                    <figure className={`quote-card card m-0 mb-5 p-6 md:p-8 ${toneForCompany(t.company)}`}>
                                                        <span
                                                            className="inline-flex items-center rounded-full px-3 py-1 text-[13px] font-semibold"
                                                            style={{ background: 'var(--tone-soft)', color: 'var(--tone-ink)' }}
                                                        >
                                                            {t.company}
                                                        </span>

                                                        <blockquote className="mt-5 space-y-4">
                                                            {t.quote.map((paragraph, p) => (
                                                                <p key={p} className="text-[17px] text-body-strong leading-relaxed">
                                                                    {paragraph}
                                                                </p>
                                                            ))}
                                                        </blockquote>

                                                        <figcaption className="mt-7 pt-6 border-t border-rule flex items-center gap-4">
                                                            <div className="w-12 h-12 shrink-0 overflow-hidden rounded-full bg-sunk">
                                                                <img
                                                                    src={t.photo}
                                                                    alt={t.name}
                                                                    width="400"
                                                                    height="400"
                                                                    loading="lazy"
                                                                    decoding="async"
                                                                    className="quote-avatar w-full h-full object-cover"
                                                                />
                                                            </div>
                                                            <div className="min-w-0">
                                                                <div className="font-semibold tracking-tight leading-tight">{t.name}</div>
                                                                <div className="text-sm text-muted mt-0.5">
                                                                    {t.role}, {t.company}
                                                                </div>
                                                            </div>
                                                        </figcaption>
                                                    </figure>
                                                </Reveal>
                                            ))}
                                        </div>
                                    </div>
                                </section>

                                {/* CONTACT
                                    One instruction instead of a form, with the
                                    address printed underneath so a reader with no
                                    mail client configured can copy it. The socials
                                    sit in an app dock. */}
                                <section id="contact" className="pt-8 pb-10 md:pb-14 scroll-mt-24">
                                    <div className="max-w-6xl mx-auto px-5 md:px-8">
                                        <ContactStudio socials={socials} />
                                    </div>
                                </section>
                            </>

                        ) : currentView === 'resume' ? (
                            <Resume onBack={() => navigate({ name: 'home' })} />
                        ) : currentView === 'about' ? (
                            <AboutPage onBack={() => navigate({ name: 'home' })} />
                        ) : currentView === 'ewave' ? (
                            <EwaveCaseStudy
                                variant={route.variant}
                                onBack={() => navigate({ name: 'home' })}
                                onNext={() => handleNextProject('ewave')}
                                onSwitchVariant={(nextVariant) => {
                                    // Land the reader at the equivalent section
                                    // rather than the top of the other version.
                                    navigate(
                                        { name: 'work', slug: 'ewave', variant: nextVariant },
                                        { scroll: sectionAtViewportTop() }
                                    );
                                }}
                                variantHref={(v) => routeToPath({ name: 'work', slug: 'ewave', variant: v })}
                            />
                        ) : currentView === 'aurevia' ? (
                            <AureviaCaseStudy
                                variant={route.variant}
                                onBack={() => navigate({ name: 'home' })}
                                onNext={() => handleNextProject('aurevia')}
                                onSwitchVariant={(nextVariant) => {
                                    navigate(
                                        { name: 'work', slug: 'aurevia', variant: nextVariant },
                                        { scroll: sectionAtViewportTop() }
                                    );
                                }}
                                variantHref={(v) => routeToPath({ name: 'work', slug: 'aurevia', variant: v })}
                            />
                        ) : currentView === 'mindwell' ? (
                            <MindWellCaseStudy
                                variant={route.variant}
                                onBack={() => navigate({ name: 'home' })}
                                onNext={() => handleNextProject('mindwell')}
                                onSwitchVariant={(nextVariant) => {
                                    navigate(
                                        { name: 'work', slug: 'mindwell', variant: nextVariant },
                                        { scroll: sectionAtViewportTop() }
                                    );
                                }}
                                variantHref={(v) => routeToPath({ name: 'work', slug: 'mindwell', variant: v })}
                            />
                        ) : currentProjectData ? (
                            <CaseStudy
                                project={currentProjectData}
                                onBack={() => navigate({ name: 'home' })}
                                onNext={() => handleNextProject(currentView)}
                            />
                        ) : (
                            // Unknown /work/<slug>: say so rather than render blank.
                            <div className="min-h-screen flex items-center px-6 md:px-12">
                                <div className="max-w-xl">
                                    <span className="font-mono text-xs uppercase tracking-widest text-muted block mb-6">// 404</span>
                                    <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-ink mb-6">
                                        That page moved.
                                    </h1>
                                    <p className="text-lg text-body leading-relaxed mb-10">
                                        The case study you're looking for isn't here. It may have been renamed.
                                    </p>
                                    <a
                                        {...linkProps({ name: 'home' })}
                                        className="inline-flex items-center gap-2 bg-inverse text-on-inverse px-8 py-4 font-bold text-sm tracking-widest uppercase hover:opacity-90 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focusring"
                                    >
                                        Back to work <ArrowRight size={16} />
                                    </a>
                                </div>
                            </div>
                        )}

                    </main>
                </div>
            );
        };

        const root = createRoot(document.getElementById('root'));
        root.render(<Portfolio />);
