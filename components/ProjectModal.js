import { motion, AnimatePresence } from 'framer-motion';
import styles from '../styles/Home.module.css';

const ProjectModal = ({ project, isOpen, onClose }) => {
    if (!project) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <div className={styles.modalOverlay} onClick={onClose}>
                    <motion.div
                        className={styles.modalContainer}
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button className={styles.modalClose} onClick={onClose}>&times;</button>

                        <div className={styles.modalHeader}>
                            <h1 className={styles.modalTitle}>{project.name}</h1>
                            <p className={styles.modalCompany}>{project.company}</p>
                            <p className={styles.modalDate}>{project.date}</p>
                        </div>

                        <div className={styles.modalSeparator}></div>

                        <div className={styles.modalContent}>
                            {/* 1. Program Overviews */}
                            <div className={styles.modalSection}>
                                <h2>Program Overviews & Role Scope</h2>
                                <div className={styles.modalSubSection}>
                                    <p dangerouslySetInnerHTML={{ __html: project.overview }}></p>
                                    <p dangerouslySetInnerHTML={{ __html: project.roleDetails }}></p>
                                </div>
                            </div>

                            {/* 2. Documentations & Scale */}
                            <div className={styles.modalSection}>
                                <h2>Documentations & Scale</h2>
                                <div className={styles.modalImageWrapper}>
                                    <img src={project.image} alt={`${project.name} Documentation`} className={styles.modalBodyImage} />
                                </div>
                                <p dangerouslySetInnerHTML={{ __html: project.docScale }}></p>
                            </div>

                            {/* 3. The Problem & Challenges */}
                            <div className={styles.modalSection}>
                                <h2>The Problem & Challenges</h2>
                                <div className={styles.modalSubSection}>
                                    <p dangerouslySetInnerHTML={{ __html: project.problem }}></p>
                                </div>
                            </div>

                            {/* Solution */}
                            <div className={styles.modalSection}>
                                <h2>Solution</h2>
                                <div className={styles.modalSubSection}>
                                    {project.solutionHighlight && (
                                        <p><strong dangerouslySetInnerHTML={{ __html: project.solutionHighlight }}></strong></p>
                                    )}
                                    <ul className={styles.modalList}>
                                        {project.solutions && project.solutions.map((step, i) => (
                                            <li key={i} dangerouslySetInnerHTML={{ __html: step }}></li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            {/* Final Impact */}
                            <div className={styles.modalSection}>
                                <h2>Final Impact</h2>
                                <div className={styles.modalSubSection}>
                                    <p dangerouslySetInnerHTML={{ __html: project.impact }}></p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default ProjectModal;
