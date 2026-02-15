import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import styles from '../styles/Home.module.css';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

const ContactSection = () => {
    const sectionRef = useRef(null);
    const [status, setStatus] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        const form = e.target;
        const data = new FormData(form);

        try {
            const response = await fetch('https://formspree.io/f/mgolaoge', {
                method: 'POST',
                body: data,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                setStatus('SUCCESS');
                form.reset();
            } else {
                const errorData = await response.json();
                console.error('Formspree Error:', errorData);
                setStatus('ERROR');
            }
        } catch (error) {
            console.error('Submission Error:', error);
            setStatus('ERROR');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (typeof window === 'undefined' || !sectionRef.current) return;

        const ctx = gsap.context(() => {
            const section = sectionRef.current;

            // Section header dramatic entrance (scale from 0.8 → 1)
            gsap.fromTo(section.querySelector(`.${styles.sectionHeader}`),
                { opacity: 0, y: 40, scale: 0.9 },
                {
                    opacity: 1, y: 0, scale: 1,
                    duration: 0.8,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: section,
                        start: 'top 80%',
                        toggleActions: 'play none none none',
                    },
                }
            );

            // Form fields stagger in one by one
            const formGroups = section.querySelectorAll(`.${styles.formGroup}`);
            gsap.fromTo(formGroups,
                { opacity: 0, y: 30, x: -20 },
                {
                    opacity: 1, y: 0, x: 0,
                    duration: 0.6,
                    stagger: 0.15,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: section.querySelector(`.${styles.contactForm}`),
                        start: 'top 85%',
                        toggleActions: 'play none none none',
                    },
                }
            );

            // Submit button entrance
            const submitBtn = section.querySelector(`.${styles.submitButton}`);
            if (submitBtn) {
                gsap.fromTo(submitBtn,
                    { opacity: 0, y: 20, scale: 0.95 },
                    {
                        opacity: 1, y: 0, scale: 1,
                        duration: 0.5,
                        ease: 'back.out(1.5)',
                        scrollTrigger: {
                            trigger: submitBtn,
                            start: 'top 95%',
                            toggleActions: 'play none none none',
                        },
                    }
                );
            }

            // Social icons bounce in with spring
            const socialIcons = section.querySelectorAll(`.${styles.socialCircle}`);
            gsap.fromTo(socialIcons,
                { opacity: 0, scale: 0, rotation: -15 },
                {
                    opacity: 1, scale: 1, rotation: 0,
                    duration: 0.5,
                    stagger: 0.12,
                    ease: 'back.out(2)',
                    scrollTrigger: {
                        trigger: section.querySelector(`.${styles.socialFollow}`),
                        start: 'top 90%',
                        toggleActions: 'play none none none',
                    },
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="contact" className={styles.section} ref={sectionRef}>
            <div className={styles.sectionHeader} style={{ opacity: 0 }}>
                <h2 className={styles.sectionTitle}>Get In Touch</h2>
                <p className={styles.sectionSubtitle}>Have a project in mind or just want to say hi?</p>
            </div>

            <div className={styles.contactContainer}>
                <motion.form
                    onSubmit={handleSubmit}
                    className={styles.contactForm}
                    initial={{ opacity: 1 }}
                    animate={{ opacity: 1 }}
                >
                    <div className={styles.formGroup} style={{ opacity: 0 }}>
                        <input type="text" name="name" placeholder="Name" required className={styles.formInput} />
                    </div>
                    <div className={styles.formGroup} style={{ opacity: 0 }}>
                        <input type="email" name="email" placeholder="Email" required className={styles.formInput} />
                    </div>
                    <div className={styles.formGroup} style={{ opacity: 0 }}>
                        <textarea name="message" placeholder="Message" required rows="5" className={styles.formInput}></textarea>
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className={styles.submitButton}
                        style={{ opacity: 0 }}
                    >
                        {isLoading ? 'Sending...' : 'Send Message'}
                    </button>

                    <AnimatePresence>
                        {status === 'SUCCESS' && (
                            <motion.p
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className={styles.successMessage}
                            >
                                Thanks! Your message has been sent successfully.
                            </motion.p>
                        )}
                        {status === 'ERROR' && (
                            <motion.p
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className={styles.errorMessage}
                            >
                                Oops! Something went wrong. Please try again.
                            </motion.p>
                        )}
                    </AnimatePresence>
                </motion.form>

                <div className={styles.socialFollow}>
                    <p className={styles.socialFollowText}>Or follow me on</p>
                    <div className={styles.socialIconsGrid}>
                        <a href="https://github.com/muhammadhilmiasardan" target="_blank" rel="noopener noreferrer" className={styles.socialCircle} style={{ opacity: 0 }}>
                            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"></path></svg>
                        </a>
                        <a href="https://www.linkedin.com/in/muhammad-hilmi-asardan/" target="_blank" rel="noopener noreferrer" className={styles.socialCircle} style={{ opacity: 0 }}>
                            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.238 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"></path></svg>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;
