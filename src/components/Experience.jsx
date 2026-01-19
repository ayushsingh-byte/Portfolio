import React from "react";
import {
    VerticalTimeline,
    VerticalTimelineElement,
} from "react-vertical-timeline-component";
import { motion } from "framer-motion";

import "react-vertical-timeline-component/style.min.css";

import { styles } from "../styles";
import { experiences } from "../constants";
import { SectionWrapper } from "../hoc";
import { textVariant } from "../utils/motion";
import HackerText from "./HackerText";

const ExperienceCard = ({ experience }) => {
    return (
        <VerticalTimelineElement
            contentStyle={{
                background: "linear-gradient(145deg, rgba(21, 16, 48, 0.95) 0%, rgba(16, 13, 37, 0.95) 100%)",
                color: "#fff",
                border: "1px solid rgba(145, 94, 255, 0.2)",
                boxShadow: "0 10px 40px -15px rgba(145, 94, 255, 0.3)",
                borderRadius: "16px",
            }}
            contentArrowStyle={{ borderRight: "7px solid rgba(145, 94, 255, 0.5)" }}
            date={experience.date}
            iconStyle={{
                background: "linear-gradient(135deg, #915eff 0%, #5a3fbd 100%)",
                boxShadow: "0 0 20px rgba(145, 94, 255, 0.6)",
            }}
            icon={
                <div className='flex justify-center items-center w-full h-full'>
                    <div className="text-[12px] font-bold text-white">EDU</div>
                </div>
            }
        >
            <div>
                <h3 className='text-white text-[24px] font-bold'>{experience.title}</h3>
                <p
                    className='text-secondary text-[16px] font-semibold'
                    style={{ margin: 0 }}
                >
                    {experience.company_name}
                </p>
            </div>

            <ul className='mt-5 list-disc ml-5 space-y-2'>
                {experience.points.map((point, index) => (
                    <li
                        key={`experience-point-${index}`}
                        className='text-white-100 text-[14px] pl-1 tracking-wider leading-relaxed'
                    >
                        {point}
                    </li>
                ))}
            </ul>
        </VerticalTimelineElement>
    );
};

const Experience = () => {
    return (
        <div className='w-full flex flex-col items-center space-y-12 md:space-y-16 pt-8 md:pt-12'>
            <motion.div variants={textVariant()} className="text-center w-full">
                <p className={`${styles.sectionSubText}`}>
                    WHAT I HAVE DONE SO FAR
                </p>
                <HackerText text="Work Experience." className={`${styles.sectionHeadText}`} />
            </motion.div>

            <div className='flex flex-col w_full max-w-5xl'>
                <VerticalTimeline>
                    {experiences.map((experience, index) => (
                        <ExperienceCard
                            key={`experience-${index}`}
                            experience={experience}
                        />
                    ))}
                </VerticalTimeline>
            </div>
        </div>
    );
};

export default SectionWrapper(Experience, "work");
