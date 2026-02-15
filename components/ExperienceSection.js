import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import styles from '../styles/Home.module.css';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

const ExperienceSection = () => {
    const sectionRef = useRef(null);
    const lineRef = useRef(null);

    const milestones = [
        {
            year: '2023',
            period: '2023 - Present',
            title: 'System Information Student',
            org: 'Universitas Negeri Semarang',
            icon: '🎓',
            type: 'education',
            description: 'Majoring in Information Systems with a strong focus on Software Engineering, System Analysis, and UI/UX Design. Actively building a diverse portfolio ranging from E-commerce platforms (SepatuStore) to AI-driven Startup prototypes (TalentHive/Gemastik Top 10 University Selection) and comprehensive System Analysis blueprints (EventTix/Travelin).',
            highlights: ['Software Engineering', 'System Analysis', 'UI/UX Design', 'GEMASTIK Top 10']
        },
        {
            year: '2025',
            period: '2025',
            title: 'Backend Developer — Freelance',
            org: 'Retail & Groceries Company',
            icon: '💼',
            type: 'work',
            description: "Engineered the backend architecture for 'Star Cashier,' a custom POS system handling complex multi-tier pricing logic and real-time inventory tracking. Utilized Laravel 10 and optimized MySQL queries to automate price calculations based on membership levels, reducing manual transaction processing time by 50%.",
            highlights: ['Laravel 10', 'MySQL', 'POS System', '-50% Transaction Time']
        },
        {
            year: '2026',
            period: '2026 - Present',
            title: 'Full Stack Developer — Intern',
            org: 'PUSDATIN (Ministry of PUPR)',
            icon: '🚀',
            type: 'work',
            description: "Spearheading the end-to-end development of 'DashAlert,' an automated employee compliance dashboard using Laravel, Vite, and Tailwind CSS. Designed the intuitive UI in Figma and engineered a reactive frontend system to monitor 6 critical career milestones, projected to increase document compliance by over 90%.",
            highlights: ['Laravel & Vite', 'Figma', 'Tailwind CSS', '>90% Compliance']
        }
    ];

    useEffect(() => {
        if (typeof window === 'undefined' || !sectionRef.current) return;

        const ctx = gsap.context(() => {
            const section = sectionRef.current;

            // Section header entrance
            gsap.fromTo(section.querySelector(`.${styles.sectionHeader}`),
                { opacity: 0, y: 50 },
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

            // Animate the vertical line growing downward
            if (lineRef.current) {
                gsap.fromTo(lineRef.current,
                    { scaleY: 0 },
                    {
                        scaleY: 1,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: section.querySelector(`.${styles.timeline}`),
                            start: 'top 80%',
                            end: 'bottom 60%',
                            scrub: 0.8,
                        },
                    }
                );
            }

            // Milestone items stagger with alternating directions
            const items = section.querySelectorAll(`.${styles.timelineItem}`);
            items.forEach((item, i) => {
                gsap.fromTo(item,
                    { opacity: 0, x: i % 2 === 0 ? -50 : 50, y: 20 },
                    {
                        opacity: 1, x: 0, y: 0,
                        duration: 0.8,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: item,
                            start: 'top 88%',
                            toggleActions: 'play none none none',
                        },
                    }
                );
            });

            // Year markers pop in
            const markers = section.querySelectorAll(`.${styles.timelineMarker}`);
            markers.forEach((marker) => {
                gsap.fromTo(marker,
                    { opacity: 0, scale: 0 },
                    {
                        opacity: 1, scale: 1,
                        duration: 0.5,
                        ease: 'back.out(2)',
                        scrollTrigger: {
                            trigger: marker,
                            start: 'top 88%',
                            toggleActions: 'play none none none',
                        },
                    }
                );
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="experience" className={styles.section} ref={sectionRef}>
            <div className={styles.sectionHeader} style={{ opacity: 0 }}>
                <h2 className={styles.sectionTitle}>My Journey</h2>
                <p className={styles.sectionSubtitle}>Education, experience & career milestones</p>
            </div>

            <div className={styles.timeline}>
                {/* The animated vertical line */}
                <div className={styles.timelineLine} ref={lineRef} />

                {milestones.map((ms, index) => (
                    <div
                        key={index}
                        className={`${styles.timelineItem} ${index % 2 === 0 ? styles.timelineLeft : styles.timelineRight}`}
                        style={{ opacity: 0 }}
                    >
                        {/* Center marker */}
                        <div className={styles.timelineMarker} style={{ opacity: 0 }}>
                            <span className={styles.timelineIcon}>{ms.icon}</span>
                        </div>

                        {/* Content card */}
                        <motion.div
                            className={styles.timelineCard}
                            whileHover={{
                                y: -4,
                                transition: { type: 'spring', stiffness: 400, damping: 20 }
                            }}
                        >
                            <div className={styles.timelineCardHeader}>
                                <span className={styles.timelineYear}>{ms.year}</span>
                                <span className={`${styles.badge} ${styles.timelineBadge}`}>{ms.period}</span>
                            </div>
                            <h3 className={styles.timelineTitle}>{ms.title}</h3>
                            <p className={styles.timelineOrg}>{ms.org}</p>
                            <p className={styles.timelineDesc}>{ms.description}</p>
                            <div className={styles.timelineHighlights}>
                                {ms.highlights.map((h, i) => (
                                    <motion.span
                                        key={i}
                                        className={styles.timelineTag}
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        {h}
                                    </motion.span>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ExperienceSection;
