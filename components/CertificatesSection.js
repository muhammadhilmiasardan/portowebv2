import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import styles from '../styles/Home.module.css';
import MagicCard from './MagicCard';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

const CertificatesSection = () => {
    const [showAll, setShowAll] = useState(false);
    const sectionRef = useRef(null);

    const certifications = [
        {
            title: "Java Fundamentals",
            provider: "Oracle Academy",
            image: "/assets/certificate/Java_Fundamentals_–_English_Award_Of_Completion.jpg"
        },
        {
            title: "DevOps",
            provider: "Dicoding Indonesia",
            image: "/assets/certificate/Devops dicoding.jpg"
        },
        {
            title: "Junior Cybersecurity Analyst",
            provider: "Cisco Networking Academy",
            image: "/assets/certificate/Junior Cybersecurity Analyst Career Path.jpg"
        },
        {
            title: "Introduction to GitHub",
            provider: "Microsoft",
            image: "/assets/certificate/Introduction to GitHub.jpg"
        },
        {
            title: "Develop a Company Website with Wix",
            provider: "Coursera",
            image: "/assets/certificate/Develop a Company Website with Wix.jpeg"
        },
        {
            title: "Creating Engaging Presentations with Mentimeter",
            provider: "Coursera",
            image: "/assets/certificate/Creating Engaging Presentations with Mentimeter.jpeg"
        },
        {
            title: "Getting Started with Microsoft Excel",
            provider: "Coursera",
            image: "/assets/certificate/Getting Started with Microsoft Excel.jpeg"
        },
        {
            title: "Basic Game Development using Scratch",
            provider: "Coursera",
            image: "/assets/certificate/Introduction to Basic Game Development using Scratch.jpeg"
        },
        {
            title: "Build Community Driven Projects on GitHub",
            provider: "Microsoft",
            image: "/assets/certificate/Build community driven software projects on github.jpg"
        },
        {
            title: "Contribute to an Open Source Project on GitHub",
            provider: "Microsoft",
            image: "/assets/certificate/Contribute to an open-source project on GitHub.jpg"
        },
        {
            title: "Create an Open Source Program on GitHub",
            provider: "Microsoft",
            image: "/assets/certificate/Create an open-source program by using GitHub best practices.jpg"
        },
        {
            title: "Maintain a Secure Repository on GitHub",
            provider: "Microsoft",
            image: "/assets/certificate/Maintain a secure repository by using GitHub best practices.jpg"
        },
        {
            title: "Manage an InnerSource Program",
            provider: "Microsoft",
            image: "/assets/certificate/Manage an InnerSource program by using.jpg"
        },
        {
            title: "Manage Repository Changes with Pull Requests",
            provider: "Microsoft",
            image: "/assets/certificate/Manage repository changes by using pull requests on GitHub.jpg"
        },
        {
            title: "Migrate your Repository on GitHub",
            provider: "Microsoft",
            image: "/assets/certificate/Migrate your repository by using GitHub best practices.jpg"
        },
        {
            title: "Upload your Project on GitHub",
            provider: "Microsoft",
            image: "/assets/certificate/Upload your project by using GitHub best practices.jpg"
        }
    ];

    const handleToggle = () => {
        if (showAll) {
            window.scrollTo({
                top: sectionRef.current.offsetTop - 100,
                behavior: 'smooth'
            });
            setTimeout(() => setShowAll(false), 300);
        } else {
            setShowAll(true);
        }
    };

    useEffect(() => {
        if (typeof window === 'undefined' || !sectionRef.current) return;

        const ctx = gsap.context(() => {
            const section = sectionRef.current;

            // Section header dramatic entrance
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

            // Certificate cards cascading diagonal reveal
            const cards = section.querySelectorAll(`.${styles.certCard}`);
            cards.forEach((card, i) => {
                gsap.fromTo(card,
                    { opacity: 0, y: 40, scale: 0.92 },
                    {
                        opacity: 1, y: 0, scale: 1,
                        duration: 0.6,
                        delay: i * 0.06,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: section.querySelector(`.${styles.certGrid}`),
                            start: 'top 85%',
                            toggleActions: 'play none none none',
                        },
                    }
                );
            });

            // Show All button subtle pulse
            const btn = section.querySelector(`.${styles.secondaryBtn}`);
            if (btn) {
                gsap.fromTo(btn,
                    { opacity: 0, y: 20 },
                    {
                        opacity: 1, y: 0,
                        duration: 0.6,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: btn,
                            start: 'top 95%',
                            toggleActions: 'play none none none',
                        },
                    }
                );
            }
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const displayedCertificates = showAll ? certifications : certifications.slice(0, 6);

    return (
        <section id="certificates" className={styles.section} ref={sectionRef}>
            <div className={styles.sectionHeader} style={{ opacity: 0 }}>
                <h2 className={styles.sectionTitle}>Certificates</h2>
                <p className={styles.sectionSubtitle}>Recognition of my continuous learning and professional growth</p>
            </div>

            <motion.div
                layout
                className={styles.certGrid}
                transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
            >
                <AnimatePresence mode="popLayout" initial={false}>
                    {displayedCertificates.map((cert, index) => (
                        <motion.div
                            key={cert.title + index}
                            layout
                            initial={{ opacity: 0, scale: 0.8, y: 30 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{
                                opacity: 0,
                                scale: 0.8,
                                y: 30,
                                transition: { duration: 0.3 }
                            }}
                            transition={{
                                type: "spring",
                                stiffness: 260,
                                damping: 20,
                                delay: showAll && index >= 6 ? (index - 6) * 0.05 : 0
                            }}
                        >
                            <MagicCard className={styles.certCard}>
                                <div className={styles.certImage}>
                                    <img src={cert.image} alt={cert.title} />
                                </div>
                                <div className={styles.certInfo}>
                                    <h3 className={styles.certTitle}>{cert.title}</h3>
                                    <p className={styles.cardDesc} style={{ fontSize: '0.8rem' }}>{cert.provider}</p>
                                </div>
                            </MagicCard>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>

            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '4rem' }}>
                <button
                    onClick={handleToggle}
                    className={styles.secondaryBtn}
                    style={{ padding: '0.8rem 2.5rem', minWidth: '220px', opacity: 0 }}
                >
                    {showAll ? 'Show Less' : 'Show All Certificates'}
                </button>
            </div>
        </section>
    );
};

export default CertificatesSection;
