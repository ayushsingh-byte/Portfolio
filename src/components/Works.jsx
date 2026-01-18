import React from "react";
// import Tilt from "react-tilt"; // Original react-tilt has peer dep issues, using react-parallax-tilt which is React 18+ safe
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
// import { github } from "../assets"; // Placeholder
import { SectionWrapper } from "../hoc";
import { projects } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";
import { Github } from "lucide-react";

const ProjectCard = ({
    index,
    name,
    description,
    tags,
    image,
    source_code_link,
}) => {
    return (
        <motion.div variants={fadeIn("up", "spring", index * 0.5, 0.75)}>
            <Tilt
                tiltMaxAngleX={45}
                tiltMaxAngleY={45}
                scale={1}
                transitionSpeed={450}
                className='card-gradient p-[2px] rounded-[28px] w-full glow-on-hover shadow-2xl'
            >
                <div className='bg-tertiary rounded-[26px] p-7'>
                    <div className='relative w-full h-[280px] group'>
                        <div className="w-full h-full object-cover rounded-2xl bg-gradient-to-br from-purple-900/40 via-black-200 to-tertiary flex items-center justify-center text-6xl shadow-inner">
                            💼
                        </div>

                        <div className='absolute inset-0 flex justify-end m-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300'>
                            <div
                                onClick={() => window.open(source_code_link, "_blank")}
                                className='purple-gradient w-14 h-14 rounded-full flex justify-center items-center cursor-pointer hover:scale-110 transition-transform shadow-2xl'
                            >
                                <Github className="w-7 h-7 text-white" />
                            </div>
                        </div>
                    </div>

                    <div className='mt-7'>
                        <h3 className='text-white font-bold text-[28px] hover:text-purple-400 transition-colors leading-tight'>{name}</h3>
                        <p className='mt-4 text-secondary text-[16px] leading-relaxed'>{description}</p>
                    </div>

                    <div className='mt-6 flex flex-wrap gap-3'>
                        {tags.map((tag) => (
                            <p
                                key={`${name}-${tag.name}`}
                                className={`text-[15px] ${tag.color} bg-black-100/60 px-4 py-2 rounded-full font-medium`}
                            >
                                #{tag.name}
                            </p>
                        ))}
                    </div>
                </div>
            </Tilt>
        </motion.div>
    );
};

const Works = () => {
    return (
        <div className='w-full flex flex-col items-center space-y-12 md:space-y-16'>
            <motion.div variants={textVariant()} className="text-center w-full">
                <p className={styles.sectionSubText}>MY WORK</p>
                <h2 className={`${styles.sectionHeadText}`}>Projects.</h2>
            </motion.div>

            <div className='w-full flex justify-center px-4'>
                <motion.p
                    variants={fadeIn("", "", 0.1, 1)}
                    className='text-secondary text-[20px] max-w-5xl leading-[38px] text-center'
                >
                    Following projects showcases my skills and experience through
                    real-world examples of my work. Each project is briefly described with
                    links to code repositories and live demos in it. It reflects my
                    ability to solve complex problems, work with different technologies,
                    and manage projects effectively.
                </motion.p>
            </div>

            <div className='w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 px-4 max-w-7xl'>
                {projects.map((project, index) => (
                    <ProjectCard key={`project-${index}`} index={index} {...project} />
                ))}
            </div>
        </div>
    );
};

export default SectionWrapper(Works, "");
