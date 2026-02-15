import styles from '../styles/Home.module.css';

const Footer = () => {
    return (
        <footer id="contact" className={styles.footer}>
            <p>&copy; {new Date().getFullYear()} Porto Studio. Built with passion and precision.</p>
            <div className={styles.socialLinks}>
                <a href="#" target="_blank" rel="noopener noreferrer">GitHub</a>
                <a href="#" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a href="#" target="_blank" rel="noopener noreferrer">Twitter</a>
                <a href="mailto:hello@example.com">Email</a>
            </div>
        </footer>
    );
};

export default Footer;
