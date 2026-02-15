import { useRef, useState, useEffect } from "react";
import styles from "../styles/Home.module.css";

const SpotlightCard = ({ children, className = "", spotlightColor = "rgba(255, 255, 255, 0.2)" }) => {
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);

    const containerRef = useRef(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [opacity, setOpacity] = useState(0);

    const handleMouseMove = (e) => {
        if (!containerRef.current) return;

        const rect = containerRef.current.getBoundingClientRect();
        setPosition({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        });
    };

    const handleMouseEnter = () => setOpacity(1);
    const handleMouseLeave = () => setOpacity(0);

    if (!mounted) return <div className={`${styles.spotlightCard} ${className}`}>{children}</div>;

    return (
        <div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className={`${styles.spotlightCard} ${className}`}
            style={{
                position: "relative",
                overflow: "hidden"
            }}
        >
            <div
                className={styles.spotlight}
                style={{
                    background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, ${spotlightColor}, transparent 40%)`,
                    opacity: opacity,
                }}
            />
            <div className={styles.spotlightContent}>{children}</div>
        </div>
    );
};

export default SpotlightCard;
