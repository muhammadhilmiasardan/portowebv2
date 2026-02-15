import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { motion } from 'framer-motion';
import styles from '../styles/Home.module.css';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

const TechStackSection = () => {
    const sectionRef = useRef(null);

    const coreTech = [
        { name: 'Laravel', slug: 'laravel' },
        { name: 'Next.js', slug: 'nextdotjs' },
        { name: 'React', slug: 'react' },
        { name: 'PHP', slug: 'php' },
        { name: 'Node.js', slug: 'nodedotjs' },
        { name: 'MySQL', slug: 'mysql' },
        { name: 'Tailwind CSS', slug: 'tailwindcss' }
    ];

    const tools = [
        { name: 'Figma', slug: 'figma' },
        { name: 'DBeaver', slug: 'dbeaver' },
        { name: 'Postman', slug: 'postman' },
        { name: 'Draw.io', slug: 'diagramsdotnet' },
        { name: 'Vite', slug: 'vite' },
        { name: 'Git', slug: 'git' }
    ];

    const getIconUrl = (slug) => `https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/${slug}.svg`;

    useEffect(() => {
        if (typeof window === 'undefined' || !sectionRef.current) return;

        const ctx = gsap.context(() => {
            const section = sectionRef.current;

            // Section header entrance
            gsap.fromTo(section.querySelector(`.${styles.sectionHeader}`),
                { opacity: 0, y: 40 },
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

            // Tech items: diagonal wave stagger
            const allItems = section.querySelectorAll(`.${styles.techItem}`);
            gsap.fromTo(allItems,
                { opacity: 0, y: 30, scale: 0.9 },
                {
                    opacity: 1, y: 0, scale: 1,
                    duration: 0.5,
                    stagger: 0.08,
                    ease: 'back.out(1.4)',
                    scrollTrigger: {
                        trigger: section.querySelector(`.${styles.techContainer}`),
                        start: 'top 85%',
                        toggleActions: 'play none none none',
                    },
                }
            );

            // Category titles
            gsap.fromTo(section.querySelectorAll(`.${styles.techCategoryTitle}`),
                { opacity: 0, x: -30 },
                {
                    opacity: 1, x: 0,
                    duration: 0.6,
                    stagger: 0.15,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: section.querySelector(`.${styles.techContainer}`),
                        start: 'top 85%',
                        toggleActions: 'play none none none',
                    },
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section className={styles.techStackSection} ref={sectionRef}>
            <div className={styles.sectionHeader} style={{ opacity: 0 }}>
                <h2 className={styles.sectionTitle}>Tech Stack</h2>
                <p className={styles.sectionSubtitle}>Tools & Technologies I use to bring ideas to life</p>
            </div>

            <div className={styles.techContainer}>
                <div className={styles.techGroup}>
                    <h3 className={styles.techCategoryTitle} style={{ opacity: 0 }}>Core Technologies</h3>
                    <div className={styles.techGrid}>
                        {coreTech.map((tech) => (
                            <motion.div
                                key={tech.name}
                                className={styles.techItem}
                                style={{ opacity: 0 }}
                                whileHover={{
                                    scale: 1.08,
                                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                                    transition: { type: 'spring', stiffness: 400, damping: 15 }
                                }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <div className={styles.techIconWrapper}>
                                    <img
                                        src={getIconUrl(tech.slug)}
                                        alt={`${tech.name} logo`}
                                        className={styles.techIconImg}
                                    />
                                </div>
                                <span className={styles.techName}>{tech.name}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <div className={styles.techGroup}>
                    <h3 className={styles.techCategoryTitle} style={{ opacity: 0 }}>Tools & Frameworks</h3>
                    <div className={styles.techGrid}>
                        {tools.map((tool) => (
                            <motion.div
                                key={tool.name}
                                className={styles.techItem}
                                style={{ opacity: 0 }}
                                whileHover={{
                                    scale: 1.08,
                                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                                    transition: { type: 'spring', stiffness: 400, damping: 15 }
                                }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <div className={styles.techIconWrapper}>
                                    <img
                                        src={getIconUrl(tool.slug)}
                                        alt={`${tool.name} logo`}
                                        className={styles.techIconImg}
                                    />
                                </div>
                                <span className={styles.techName}>{tool.name}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TechStackSection;
