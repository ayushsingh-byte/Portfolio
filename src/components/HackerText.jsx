import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const HackerText = ({ text, className, speed = 30 }) => {
    const [displayText, setDisplayText] = useState(text);
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    const animateText = () => {
        let iteration = 0;

        const interval = setInterval(() => {
            setDisplayText(prev =>
                text
                    .split("")
                    .map((letter, index) => {
                        if (index < iteration) {
                            return text[index];
                        }
                        return letters[Math.floor(Math.random() * letters.length)];
                    })
                    .join("")
            );

            if (iteration >= text.length) {
                clearInterval(interval);
            }

            iteration += 1 / 3;
        }, speed);
    };

    useEffect(() => {
        if (isInView) {
            animateText();
        }
    }, [isInView]);

    return (
        <motion.h2
            ref={ref}
            className={className}
            onMouseEnter={animateText}
        >
            {displayText}
        </motion.h2>
    );
};

export default HackerText;
