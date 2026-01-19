import React from "react";

import { SectionWrapper } from "../hoc";
import { technologies } from "../constants";
import { styles } from "../styles";
import HackerText from "./HackerText";
import { Code, Smartphone, Globe, ShieldCheck, Network, Server, Cloud, Bug, Database, Apple } from "lucide-react";

// Map technology tokens to colored Devicon SVG logos
const iconUrls = {
    html: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
    css: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
    javascript: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    typescript: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    reactjs: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    redux: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg",
    tailwind: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
    nodejs: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    mongodb: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
    threejs: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cg fill='white'%3E%3Cpath d='M50 10 L85 30 L85 70 L50 90 L15 70 L15 30 Z' fill='none' stroke='white' stroke-width='2'/%3E%3Cline x1='50' y1='10' x2='50' y2='90' stroke='white' stroke-width='1.5'/%3E%3Cline x1='15' y1='50' x2='85' y2='50' stroke='white' stroke-width='1.5'/%3E%3C/g%3E%3C/svg%3E",
    git: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    figma: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
    docker: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
    android: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-plain.svg",
    apple: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apple/apple-original.svg",
    python: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    aws: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
    cisco: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cisco/cisco-original.svg",
    adobexd: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/xd/xd-original.svg",
    mssql: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftsqlserver/microsoftsqlserver-plain.svg",
    quickheal: "https://cdn.brandfetch.io/idNBiLEMXo/w/400/h/400/theme/dark/icon.jpeg?c=1bxid64Mup7aczewSAYMX&t=1764865793723",
};

const fallbackSlugs = {
    aws: "amazonaws",
    cisco: "cisco",
    adobexd: "adobexd",
    mssql: "microsoftsqlserver",
    quickheal: "quickheal",
};

const fallbackSrc = (key) =>
    fallbackSlugs[key]
        ? `https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/${fallbackSlugs[key]}.svg`
        : "";

const extraSkills = [
    { name: "UI/UX (Adobe XD)", src: iconUrls.adobexd },
    { name: "Full-Stack Development", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
    { name: "Android Development", src: iconUrls.android },
    { name: "iOS Development", src: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/apple.svg" },
    { name: "Web Development", src: iconUrls.html },
    { name: "Network Security", src: iconUrls.cisco },
    { name: "Server Security", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg" },
    { name: "Cloud Security", src: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/amazonaws.svg" },
    { name: "Ethical Hacking", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kalilinux/kalilinux-original.svg" },
    { name: "Python", src: iconUrls.python },
    { name: "Database Architect", src: "https://i.postimg.cc/zvR8dR2C/database-file.png" },
    { name: "Windows", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/windows8/windows8-original.svg" },
    { name: "Quick Heal Digital Forensics (Certified)", src: iconUrls.quickheal },
    { name: "Quick Heal Network Security Analyst", src: iconUrls.quickheal },
    { name: "Quick Heal VAPT Analyst", src: iconUrls.quickheal },
];

const Tech = () => {
    return (
        <div className='w-full flex flex-col items-center text-center gap-10 pt-16 md:pt-24'>
            <div className='space-y-3'>
                <p className={`${styles.sectionSubText}`}>TOOLS & STACK</p>
                <HackerText text="Skills." className={`${styles.sectionHeadText} text-center`} />
            </div>

            <div className='flex flex-row flex-wrap justify-center gap-12 md:gap-14 py-4 md:py-8 max-w-7xl px-4'>
                {technologies.map((technology) => {
                    const src = iconUrls[technology.icon];
                    return (
                        <div className='w-28 md:w-32 flex flex-col items-center transition-transform hover:scale-110 duration-300' key={technology.name}>
                            {src ? (
                                <div className='w-20 md:w-24 h-20 md:h-24 p-3 rounded-2xl bg-white/5 border border-white/10 shadow-lg backdrop-blur-sm flex items-center justify-center'>
                                    <img src={src} alt={technology.name} loading='lazy' className='w-full h-full object-contain' />
                                </div>
                            ) : (
                                <div className='w-20 h-20 rounded-2xl bg-white/5 border border-white/10' />
                            )}
                            <p className="text-center mt-4 text-secondary text-[13px] md:text-[14px] font-medium">{technology.name}</p>
                        </div>
                    );
                })}
            </div>

            <div className='space-y-3 mt-8'>
                <p className={`${styles.sectionSubText}`}>MORE SKILLS & CERTIFICATIONS</p>
            </div>

            <div className='flex flex-row flex-wrap justify-center gap-10 md:gap-12 py-4 md:py-6 max-w-7xl px-4'>
                {extraSkills.map((skill) => (
                    <div key={skill.name} className='w-44 md:w-48 flex flex-col items-center'>
                        <div className='w-20 md:w-24 h-20 md:h-24 p-3 rounded-2xl bg-white/5 border border-white/10 shadow-lg backdrop-blur-sm flex items-center justify-center overflow-hidden'>
                            {skill.src ? (
                                <img
                                    src={skill.src}
                                    alt={skill.name}
                                    loading='lazy'
                                    className={`w-full h-full object-contain rounded-lg ${['iOS Development', 'Cloud Security'].includes(skill.name) ? 'invert' : ''}`}
                                    onError={(e) => {
                                        // Try Simple Icons fallback when Devicon logo fails
                                        const key = Object.keys(iconUrls).find((k) => iconUrls[k] === skill.src);
                                        const fb = fallbackSrc(key || "");
                                        if (fb && e.currentTarget.src !== fb) {
                                            e.currentTarget.src = fb;
                                            e.currentTarget.classList.add("invert");
                                        }
                                    }}
                                />
                            ) : skill.Icon ? (
                                <skill.Icon className='w-10 h-10 md:w-12 md:h-12 text-purple-400' />
                            ) : (
                                <div className='w-10 h-10' />
                            )}
                        </div>
                        <p className='text-center mt-4 text-secondary text-[13px] md:text-[14px] font-medium'>{skill.name}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SectionWrapper(Tech, "skills");
