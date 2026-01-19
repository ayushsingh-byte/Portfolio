import React from "react";
import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt"; // Using Tilt for cards here too, or react-parallax-tilt

import { styles } from "../styles";
import { services } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";
import HackerText from "./HackerText";

import { Code2, ShieldCheck, Smartphone, Database } from "lucide-react";

const ServiceCard = ({ index, title, icon }) => {
    const icons = {
        web: Code2,
        backend: ShieldCheck,
        mobile: Smartphone,
        creator: Database,
    };

    const IconComponent = icons[icon] || Code2;

    return (
        <Tilt className='w-full'>
            <motion.div
                variants={fadeIn("right", "spring", index * 0.5, 0.75)}
                className='w-full green-pink-gradient p-[2px] rounded-[28px] shadow-2xl glow-on-hover'
            >
                <div
                    options={{
                        max: 45,
                        scale: 1,
                        speed: 450,
                    }}
                    className='card-gradient rounded-[26px] py-12 px-14 min-h-[340px] flex justify-evenly items-center flex-col'
                >
                    <div className="text-white font-bold bg-gradient-to-br from-purple-600 to-purple-900 p-6 rounded-full shadow-2xl shadow-purple-500/30 hover:shadow-purple-500/50 transition-all flex justify-center items-center">
                        <IconComponent size={40} strokeWidth={2.5} />
                    </div>

                    <h3 className='text-white text-[24px] font-bold text-center mt-6 leading-tight'>
                        {title}
                    </h3>
                </div>
            </motion.div>
        </Tilt>
    );
};

const About = () => {
    return (
        <div className='w-full flex flex-col items-center pb-12 md:pb-16'>
            <motion.div variants={textVariant()} className="text-center w-full">
                <p className={styles.sectionSubText}>INTRODUCTION</p>
                <HackerText text="Overview." className={`${styles.sectionHeadText}`} />
            </motion.div>

            <motion.p
                variants={fadeIn("", "", 0.1, 1)}
                className='text-secondary text-[20px] max-w-5xl leading-[38px] text-center w-full px-4 mt-12 md:mt-16'
            >
                I am a BTech CSE student specializing in Network, Server and Cloud
                Security, with hands-on experience across Linux administration, web
                development, Python, Kotlin, Android development, and full-stack
                engineering. My academic foundation is strengthened by multiple
                industry-recognized certifications in Digital Forensics, Vulnerability
                Assessment & Penetration Testing (VAPT), Cloud Infrastructure Security,
                and Network Security.
            </motion.p>

            <div className='w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 px-4 max-w-7xl mt-20 md:mt-32'>
                {services.map((service, index) => (
                    <ServiceCard key={service.title} index={index} {...service} />
                ))}
            </div>
        </div>
    );
};

export default SectionWrapper(About, "about");
