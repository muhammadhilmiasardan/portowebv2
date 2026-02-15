import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

/**
 * Custom hook for GSAP ScrollTrigger animations with auto-cleanup.
 * @param {Function} animationFn - receives (el, gsap, ScrollTrigger) when ready
 * @param {Array} deps - optional dependency array
 */
export function useScrollAnimation(animationFn, deps = []) {
    const ref = useRef(null);

    useEffect(() => {
        if (typeof window === 'undefined' || !ref.current) return;

        const ctx = gsap.context(() => {
            animationFn(ref.current, gsap, ScrollTrigger);
        }, ref);

        return () => ctx.revert();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, deps);

    return ref;
}

/** Reusable: fade-in-up with stagger for child elements */
export function fadeInUpStagger(container, selector, options = {}) {
    const {
        y = 40,
        duration = 0.8,
        stagger = 0.12,
        delay = 0,
        ease = 'power3.out',
        start = 'top 85%',
    } = options;

    gsap.fromTo(
        container.querySelectorAll(selector),
        { opacity: 0, y },
        {
            opacity: 1,
            y: 0,
            duration,
            stagger,
            delay,
            ease,
            scrollTrigger: {
                trigger: container,
                start,
                toggleActions: 'play none none none',
            },
        }
    );
}

/** Reusable: slide-in from a direction */
export function slideIn(element, options = {}) {
    const {
        direction = 'left',
        distance = 80,
        duration = 1,
        delay = 0,
        ease = 'power3.out',
        start = 'top 85%',
    } = options;

    const fromVars = { opacity: 0 };
    if (direction === 'left') fromVars.x = -distance;
    else if (direction === 'right') fromVars.x = distance;
    else if (direction === 'up') fromVars.y = -distance;
    else if (direction === 'down') fromVars.y = distance;

    gsap.fromTo(element, fromVars, {
        opacity: 1,
        x: 0,
        y: 0,
        duration,
        delay,
        ease,
        scrollTrigger: {
            trigger: element,
            start,
            toggleActions: 'play none none none',
        },
    });
}

/** Reusable: parallax shift on scroll */
export function parallaxShift(element, options = {}) {
    const {
        yPercent = -20,
        ease = 'none',
        start = 'top bottom',
        end = 'bottom top',
    } = options;

    gsap.to(element, {
        yPercent,
        ease,
        scrollTrigger: {
            trigger: element,
            start,
            end,
            scrub: true,
        },
    });
}

/** Reusable: scale reveal */
export function scaleReveal(element, options = {}) {
    const {
        scale = 0.9,
        duration = 0.8,
        delay = 0,
        ease = 'power3.out',
        start = 'top 85%',
    } = options;

    gsap.fromTo(
        element,
        { opacity: 0, scale },
        {
            opacity: 1,
            scale: 1,
            duration,
            delay,
            ease,
            scrollTrigger: {
                trigger: element,
                start,
                toggleActions: 'play none none none',
            },
        }
    );
}
