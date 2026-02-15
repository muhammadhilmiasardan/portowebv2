import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import styles from '../styles/Home.module.css';
import ProfileCard from './ProfileCard';
import BlurText from './BlurText';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

const AboutSection = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        if (typeof window === 'undefined' || !sectionRef.current) return;

        const ctx = gsap.context(() => {
            const section = sectionRef.current;

            // Section title clip-path reveal
            gsap.fromTo(section.querySelector(`.${styles.heroImageContainer}`),
                { opacity: 0, x: -60 },
                {
                    opacity: 1, x: 0,
                    duration: 1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: section,
                        start: 'top 80%',
                        toggleActions: 'play none none none',
                    },
                }
            );

            // About text paragraphs stagger in from right
            gsap.fromTo(
                section.querySelectorAll(`.${styles.aboutDescription}`),
                { opacity: 0, x: 50 },
                {
                    opacity: 1, x: 0,
                    duration: 0.8,
                    stagger: 0.2,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: section.querySelector(`.${styles.aboutText}`),
                        start: 'top 80%',
                        toggleActions: 'play none none none',
                    },
                }
            );

            // Section title entrance
            const titleEl = section.querySelector(`.${styles.sectionTitle}`);
            if (titleEl) {
                gsap.fromTo(titleEl,
                    { opacity: 0, y: 30 },
                    {
                        opacity: 1, y: 0,
                        duration: 0.8,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: section,
                            start: 'top 80%',
                            toggleActions: 'play none none none',
                        },
                    }
                );
            }
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="about" className={styles.section} ref={sectionRef}>
            <div className={styles.aboutGrid}>
                <div className={styles.heroImageContainer} style={{ opacity: 0 }}>
                    <ProfileCard
                        name="Hilmi"
                        title="Web Developer"
                        handle="voxouzee"
                        avatarUrl="/assets/profile.jpg"
                        status="Building cool stuff"
                    />
                    <div className={styles.glowOverlay}></div>
                </div>

                <div className={styles.aboutText}>
                    <h2 className={styles.sectionTitle} style={{ opacity: 0 }}>About Me</h2>
                    <p className={styles.aboutDescription} style={{ opacity: 0 }}>
                        Aspiring Full Stack Developer and UI/UX Designer with hands-on experience in Laravel, Vite, and Tailwind CSS. Currently optimizing government HR operations at PUSDATIN through the development of automated monitoring dashboards. I possess a holistic view of software development, ranging from System Analysis (ERD/DFD) and Database Architecture to High-Fidelity Prototyping in Figma.
                    </p>
                    <p className={styles.aboutDescription} style={{ opacity: 0 }}>
                        Proven track record in delivering functional products, including a custom POS system for retail clients that reduced transaction times by 50% and a Top-10 University finalist project for GEMASTIK XVII. Passionate about creating clean, efficient code and seamless user experiences.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
