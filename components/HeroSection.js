import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import styles from '../styles/Home.module.css';
import BlurText from './BlurText';
import ProfileCard from './ProfileCard';
import ShinyText from './ShinyText';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

const HeroSection = () => {
    const sectionRef = useRef(null);
    const badgeRef = useRef(null);
    const titleRef = useRef(null);
    const subtitleRef = useRef(null);
    const ctaRef = useRef(null);

    useEffect(() => {
        if (typeof window === 'undefined' || !sectionRef.current) return;

        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

            // Staggered entrance: badge → title → subtitle → CTA
            tl.fromTo(badgeRef.current,
                { opacity: 0, y: 30, scale: 0.9 },
                { opacity: 1, y: 0, scale: 1, duration: 0.6 }
            )
                .fromTo(titleRef.current,
                    { opacity: 0, y: 40 },
                    { opacity: 1, y: 0, duration: 0.8 },
                    '-=0.3'
                )
                .fromTo(subtitleRef.current,
                    { opacity: 0, y: 30 },
                    { opacity: 1, y: 0, duration: 0.7 },
                    '-=0.4'
                )
                .fromTo(ctaRef.current?.children ? Array.from(ctaRef.current.children) : [],
                    { opacity: 0, y: 20, scale: 0.95 },
                    { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.15 },
                    '-=0.3'
                );

            // Parallax: hero content moves up slower as user scrolls
            gsap.to(sectionRef.current.querySelector(`.${styles.heroContent}`), {
                yPercent: -15,
                ease: 'none',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top top',
                    end: 'bottom top',
                    scrub: true,
                },
            });

            // Scale-down on scroll-away
            gsap.to(sectionRef.current, {
                scale: 0.95,
                opacity: 0.7,
                ease: 'none',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: '60% top',
                    end: 'bottom top',
                    scrub: true,
                },
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="hero" className={styles.hero} ref={sectionRef}>
            <div className={styles.heroContent}>
                <div className={styles.heroText}>
                    <div className={styles.badge} ref={badgeRef} style={{ opacity: 0 }}>Available for projects</div>
                    <h1 className={styles.heroTitle} ref={titleRef} style={{ opacity: 0 }}>
                        <BlurText text="Architecting Logic. Designing Empathy" delay={0.2} />
                    </h1>
                    <p className={styles.heroSubtitle} ref={subtitleRef} style={{ opacity: 0 }}>
                        <ShinyText text="A Full Stack Developer, UI/UX Enthusiast, and System Analyst focused on crafting seamless user experiences, robust database architectures, and pixel-perfect interfaces." speed={3} />
                    </p>

                    <div className={styles.heroCTA} ref={ctaRef} style={{ opacity: 0 }}>
                        <a href="#projects" className={styles.primaryBtn}>Explore My Work</a>
                        <a href="#contact" className={styles.secondaryBtn}>Get in Touch</a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
