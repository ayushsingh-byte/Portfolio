import React from "react";
import { motion } from "framer-motion";
import { EarthCanvas } from "./canvas"; // Ensure EarthCanvas is exported from canvas/index.js
import { SectionWrapper } from "../hoc";
import { slideIn } from "../utils/motion";
import { styles } from "../styles";

const Contact = () => {
    return (
        <div className='w-full px-3 sm:px-4 md:px-6 lg:px-8 flex xl:flex-row flex-col items-center justify-center gap-16 lg:gap-20'>
            <motion.div
                variants={slideIn("left", "tween", 0.2, 1)}
                className='w-full max-w-5xl xl:max-w-4xl card-gradient rounded-[28px] p-8 sm:p-10 shadow-2xl border border-purple-500/15 backdrop-blur-lg text-center'
            >
                <p className={`${styles.sectionSubText} mb-3`}>NEXT STEPS</p>
                <h3 className={`${styles.sectionHeadText} mb-6`}>Let&apos;s collaborate.</h3>

                <div className='space-y-4 text-secondary text-[17px] leading-8 max-w-3xl mx-auto'>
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

                <div className='mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto'>
                    <a
                        href='mailto:your.email@example.com'
                        className='w-full text-center purple-gradient text-white font-bold py-4 rounded-xl shadow-2xl hover:scale-105 transition-transform'
                    >
                        Email Me
                    </a>
                    <a
                        href='/AYUSH_KUMAR_SINGH_CV.pdf'
                        className='w-full text-center bg-white/5 text-white font-bold py-4 rounded-xl border border-purple-500/30 hover:border-purple-500/60 transition-all hover:scale-105'
                        target='_blank'
                        rel='noreferrer'
                    >
                        View CV
                    </a>
                </div>

                <div className='mt-6 text-secondary text-sm text-center'>Prefer LinkedIn? Find me via the footer links below.</div>
            </motion.div>

            <motion.div
                variants={slideIn("right", "tween", 0.2, 1)}
                className='w-full xl:w-[420px] md:h-[420px] h-[320px] flex justify-center items-center'
            >
                <EarthCanvas />
            </motion.div>
        </div>
    );
};

export default SectionWrapper(Contact, "contact");
