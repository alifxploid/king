'use client';

import { useEffect, useRef } from 'react';

const EASING = 'cubic-bezier(0.16, 1, 0.3, 1)';

/**
 * Menjalankan animasi WAAPI pada satu elemen.
 * @param {HTMLElement} el - Elemen target
 * @param {'fade-up'|'fade-down'|'fade-left'|'fade-right'|'fade-scale'} from - Asal animasi
 * @param {number} duration - Durasi ms
 * @param {number} delay - Delay ms
 */
export function animateIn(el, from = 'fade-up', duration = 700, delay = 0) {
    if (!el) return;

    const fromMap = {
        'fade-up': { transform: ['translateY(32px)', 'translateY(0)'], opacity: [0, 1] },
        'fade-down': { transform: ['translateY(-32px)', 'translateY(0)'], opacity: [0, 1] },
        'fade-left': { transform: ['translateX(-32px)', 'translateX(0)'], opacity: [0, 1] },
        'fade-right': { transform: ['translateX(32px)', 'translateX(0)'], opacity: [0, 1] },
        'fade-scale': { transform: ['scale(0.92)', 'scale(1)'], opacity: [0, 1] },
    };

    const keyframes = fromMap[from] ?? fromMap['fade-up'];

    el.style.opacity = '0';
    el.style.willChange = 'transform, opacity';

    el.animate(keyframes, {
        duration,
        delay,
        easing: EASING,
        fill: 'forwards',
    }).onfinish = () => {
        el.style.willChange = 'auto';
    };
}

/**
 * Hook untuk mereveal satu ref saat scroll masuk viewport.
 * @param {{ from?: string, duration?: number, delay?: number, threshold?: number }} options
 */
export function useScrollReveal(options = {}) {
    const ref = useRef(null);
    const { from = 'fade-up', duration = 700, delay = 0, threshold = 0.15 } = options;

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        el.style.opacity = '0';

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    animateIn(el, from, duration, delay);
                    observer.unobserve(el);
                }
            },
            { threshold }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, [from, duration, delay, threshold]);

    return ref;
}

/**
 * Hook untuk mereveal sekumpulan elemen (stagger) dengan selector CSS.
 * @param {string} selector - CSS selector anak elemen (relatif ke ref container)
 * @param {{ from?: string, duration?: number, baseDelay?: number, stagger?: number, threshold?: number }} options
 */
export function useStaggerReveal(selector, options = {}) {
    const ref = useRef(null);
    const {
        from = 'fade-up',
        duration = 650,
        baseDelay = 0,
        stagger = 100,
        threshold = 0.1,
    } = options;

    useEffect(() => {
        const container = ref.current;
        if (!container) return;

        const items = Array.from(container.querySelectorAll(selector));
        items.forEach((el) => { el.style.opacity = '0'; });

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    items.forEach((el, i) => {
                        animateIn(el, from, duration, baseDelay + i * stagger);
                    });
                    observer.unobserve(container);
                }
            },
            { threshold }
        );

        observer.observe(container);
        return () => observer.disconnect();
    }, [selector, from, duration, baseDelay, stagger, threshold]);

    return ref;
}
