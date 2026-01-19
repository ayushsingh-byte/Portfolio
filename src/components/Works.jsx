import React from "react";
// import Tilt from "react-tilt"; // Original react-tilt has peer dep issues, using react-parallax-tilt which is React 18+ safe
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
// import { github } from "../assets"; // Placeholder
import { SectionWrapper } from "../hoc";
import { projects } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";
import HackerText from "./HackerText";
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
                <div className='bg-tertiary rounded-[26px] overflow-hidden h-full flex flex-col'>
                    <div className='relative w-full h-[230px]'>
                        <img
                            src={image}
                            alt='project_image'
                            className='w-full h-full object-cover'
                        />

                        <div className='absolute inset-0 flex justify-end m-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300'>
                            <div
                                onClick={() => window.open(source_code_link, "_blank")}
                                className='black-gradient w-10 h-10 rounded-full flex justify-center items-center cursor-pointer hover:scale-110 transition-transform shadow-lg'
                            >
                                <Github className="w-1/2 h-1/2 text-white" />
                            </div>
                        </div>
                    </div>

                    <div className='p-6 flex flex-col flex-1 text-center justify-between'>
                        <div>
                            <h3 className='text-white font-bold text-[24px] hover:text-purple-400 transition-colors leading-tight'>{name}</h3>
                            <p className='mt-3 text-secondary text-[14px] leading-relaxed'>{description}</p>
                        </div>

                        <div className='mt-5 flex flex-wrap gap-2 justify-center'>
                            {tags.map((tag) => (
                                <p
                                    key={`${name}-${tag.name}`}
                                    className={`text-[12px] ${tag.color} bg-black-200 px-3 py-1 rounded-full font-medium tracking-wide`}
                                >
                                    #{tag.name}
                                </p>
                            ))}
                        </div>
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
                <HackerText text="Projects." className={`${styles.sectionHeadText}`} />
            </motion.div>

            <div className='w-full flex justify-center px-6 md:px-12'>
                <motion.p
                    variants={fadeIn("", "", 0.1, 1)}
                    className='text-secondary text-[18px] max-w-3xl leading-[32px] text-center'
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
