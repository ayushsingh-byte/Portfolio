import React from "react";
import { motion } from "framer-motion";
import { EarthCanvas } from "./canvas"; // Ensure EarthCanvas is exported from canvas/index.js
import { SectionWrapper } from "../hoc";
import { slideIn } from "../utils/motion";
import HackerText from "./HackerText";
import { styles } from "../styles";

const Contact = () => {
    return (
        <div className='w-full px-4 sm:px-6 md:px-10 flex flex-col items-center justify-center gap-10 overflow-hidden'>
            <motion.div
                variants={slideIn("up", "tween", 0.2, 1)}
                className='flex-1 bg-tertiary p-8 rounded-2xl w-full max-w-2xl border border-purple-500/30 shadow-card mx-auto text-center'
            >
                <p className={`${styles.sectionSubText} text-center`}>NEXT STEPS</p>
                <HackerText text="Let's collaborate." className={`${styles.sectionHeadText} text-center mb-8`} />

                <div className='space-y-6 text-secondary text-[17px] leading-[30px] font-medium'>
                    <p>
                        BTech CSE student focused on network, server, and cloud security with hands-on work across Linux,
                        full-stack development, Python, Kotlin, Android, and cloud-native tooling.
                    </p>
                    <p>
                        Certified in Digital Forensics, VAPT, Cloud Infrastructure Security, and Network Security — applying
                        security-first thinking to engineering.
                    </p>
                    <p>
                        Recent highlights: Quantico (FinOps platform), HoneyPot Network (cyber deception), Light House
                        (fast React/Vite web), plus Android and Kotlin builds.
                    </p>
                </div>

                <div className='mt-12 flex flex-col sm:flex-row gap-4 justify-center'>
                    <a
                        href='mailto:secondayush3@gmail.com'
                        className='bg-tertiary py-3 px-8 rounded-xl outline-none w-fit text-white font-bold shadow-md shadow-primary hover:scale-105 transition-transform mx-auto sm:mx-0'
                    >
                        Email Me
                    </a>
                    <a
                        href='https://www.linkedin.com/in/ayush55/'
                        target='_blank'
                        rel='noreferrer'
                        className='bg-white/5 py-3 px-8 rounded-xl outline-none w-fit text-white font-bold border border-white/10 hover:border-white/30 transition-colors hover:scale-105 mx-auto sm:mx-0'
                    >
                        View CV
                    </a>
                </div>
            </motion.div>

            <motion.div
                variants={slideIn("up", "tween", 0.2, 1)}
                className='w-full h-[350px] md:h-[450px] flex justify-center items-center'
            >
                <EarthCanvas />
            </motion.div>
        </div>
    );
};

export default SectionWrapper(Contact, "contact");
