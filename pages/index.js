import Head from 'next/head';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import ExperienceSection from '../components/ExperienceSection';
import TechStackSection from '../components/TechStackSection';
import ProjectsSection from '../components/ProjectsSection';
import CertificatesSection from '../components/CertificatesSection';
import ContactSection from '../components/ContactSection';
import styles from '../styles/Home.module.css';

import { useEffect } from 'react';

export default function Home() {
    useEffect(() => {
        // Ensure the page starts at the top on load
        if ('scrollRestoration' in window.history) {
            window.history.scrollRestoration = 'manual';
        }
        window.scrollTo(0, 0);
    }, []);

    return (
        <>
            {/* Fixed Background Layer */}
            <div className="bg-blob blob-1"></div>
            <div className="bg-blob blob-2"></div>
            <div className="abstract-light light-1"></div>
            <div className="abstract-light light-2"></div>
            <div className="abstract-light light-3"></div>

            <div className={styles.main}>
                <Head>
                    <title>Hilmi | Software Engineer Portfolio</title>
                    <meta name="description" content="A premium software engineer portfolio built with Next.js and Framer Motion" />
                </Head>

                <Navbar />

                <main>
                    <HeroSection />
                    <AboutSection />
                    <TechStackSection />
                    <ExperienceSection />
                    <ProjectsSection />
                    <CertificatesSection />
                    <ContactSection />
                </main>
            </div>
        </>
    );
}
