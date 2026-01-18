import React from "react";
import { Mail, Github, Linkedin } from "lucide-react";
import { styles } from "../styles";

const Footer = () => {
  return (
    <footer className="w-full bg-black-200 pt-10 border-t border-white/10">
      <div className={`max-w-7xl mx-auto ${styles.paddingX} py-16 flex flex-col md:flex-row justify-between gap-10`}>

        {/* Left Side: Logo & Description */}
        <div className="flex flex-col items-start max-w-sm">
          <div className="bg-tertiary w-16 h-16 rounded-full flex justify-center items-center text-3xl mb-6 shadow-lg shadow-purple-500/20">
            A
          </div>
          <p className="text-secondary text-lg leading-relaxed text-left">
            Passionate about building secure, scalable, and user-centric digital experiences. Let's create something amazing together.
          </p>
        </div>

        {/* Right Side: Links & Connect */}
        <div className="flex flex-col md:flex-row gap-10 md:gap-20">
          {/* Quick Links */}
          <div className="flex flex-col items-start">
            <h5 className="text-white font-bold text-2xl mb-6">Quick Links</h5>
            <ul className="space-y-4 text-secondary text-lg">
              <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#work" className="hover:text-white transition-colors">Work</a></li>
            </ul>
          </div>

          {/* Connect */}
          <div className="flex flex-col items-start md:items-end">
            <h5 className="text-white font-bold text-2xl mb-6">Connect</h5>
            <div className="flex gap-4">
              <a href="https://github.com/ayushsingh-byte" target="_blank" rel="noreferrer" className="bg-tertiary p-4 rounded-full hover:bg-white/10 transition-colors group">
                <Github className="w-6 h-6 text-white group-hover:text-purple-400 transition-colors" />
              </a>
              <a href="https://www.linkedin.com/in/ayush55/" target="_blank" rel="noreferrer" className="bg-tertiary p-4 rounded-full hover:bg-white/10 transition-colors group">
                <Linkedin className="w-6 h-6 text-white group-hover:text-blue-400 transition-colors" />
              </a>
              <a href="mailto:secondayush3@gmail.com" className="bg-tertiary p-4 rounded-full hover:bg-white/10 transition-colors group">
                <Mail className="w-6 h-6 text-white group-hover:text-red-400 transition-colors" />
              </a>
            </div>
          </div>
        </div>

      </div>
      <div className="w-full bg-black-200 py-10 flex flex-col items-center border-t border-white/10">
        <p className="text-secondary text-base">
          © {new Date().getFullYear()} Ayush. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
