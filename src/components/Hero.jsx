import { motion } from "framer-motion";
import { styles } from "../styles";
import { HeroCanvas } from "./canvas";
import React, { useEffect, useState } from "react";

const Typewriter = ({ text, speed = 75 }) => {
    const [display, setDisplay] = useState("");

    useEffect(() => {
        let i = 0;
        setDisplay("");
        const id = setInterval(() => {
            i += 1;
            setDisplay(text.slice(0, i));
            if (i >= text.length) {
                clearInterval(id);
            }
        }, speed);
        return () => clearInterval(id);
    }, [text, speed]);

    return (
        <span className="relative">
            {display}
            <span className="inline-block align-middle w-[1ch] border-r-4 border-white ml-1 animate-pulse" />
        </span>
    );
};

const Hero = () => {
    return (
        <section className={`relative w-full h-screen mx-auto flex items-center`}>
            <div
                className={`max-w-7xl mx-auto w-full ${styles.paddingX} flex flex-row items-center gap-8 justify-center`}
            >
                <div className='flex flex-col justify-center items-center'>
                    <div className='w-6 h-6 rounded-full bg-[#915EFF] shadow-xl shadow-purple-500/60 animate-pulse' />
                    <div className='w-1.5 sm:h-96 h-48 violet-gradient opacity-80' />
                </div>

                <div className='flex-1 max-w-5xl'>
                    <h1 className={`${styles.heroHeadText} text-white`}>
                        <Typewriter text={"Hi, I'm Ayush Kumar Singh"} speed={50} />
                    </h1>
                    <p className={`${styles.heroSubText} text-white-100 opacity-90 leading-relaxed`}>
                        Full-Stack Developer, Cyber Security <br className='sm:block hidden' />
                        analyst , Database Architect , UI/UX Designer
                    </p>
                </div>
            </div>

            <HeroCanvas />

            <div className='absolute xs:bottom-10 bottom-32 w-full flex justify-center items-center'>
                <a href='#about'>
                    <div className='w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2'>
                        <motion.div
                            animate={{
                                y: [0, 24, 0],
                            }}
                            transition={{
                                duration: 1.5,
                                repeat: Infinity,
                                repeatType: "loop",
                            }}
                            className='w-3 h-3 rounded-full bg-secondary mb-1'
                        />
                    </div>
                </a>
            </div>
        </section>
    );
};

export default Hero;
