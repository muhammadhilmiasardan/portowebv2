import Link from 'next/link';
import styles from '../styles/Home.module.css';
import ShapeBlur from './ShapeBlur';

const Navbar = () => {
  return (
    <nav className={styles.navbarWrapper}>
      <div className={styles.navbar} style={{ position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, zIndex: 0, opacity: 0.8 }}>
          <ShapeBlur
            variation={4}
            shapeSize={1.2}
            roundness={0.5}
            borderSize={0.03}
            circleSize={0.3}
            circleEdge={0.6}
          />
        </div>

        <div style={{ position: 'relative', zIndex: 1, display: 'flex', width: '100%', justifyContent: 'space-between', alignItems: 'center', height: '100%' }}>
          <div className={styles.navLogo}>
            <Link href="/">
              <span className="gradient-text" style={{ fontSize: '1.5rem', fontWeight: 700, letterSpacing: '-1px' }}>Hilmi</span>
            </Link>
          </div>
          <ul className={styles.navLinks}>
            <li><Link href="#hero">Home</Link></li>
            <li><Link href="#about">About</Link></li>
            <li><Link href="#experience">Experience</Link></li>
            <li><Link href="#projects">Projects</Link></li>
            <li><Link href="#certificates">Certificates</Link></li>
            <li><Link href="#contact">Contact</Link></li>
          </ul>
          <div className={styles.navCTA}>
            <a
              href="https://drive.google.com/file/d/1FOtEESXaDquMOe2Kclnkgg73QfDXiKuS/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.cvBtn}
            >
              View CV
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
