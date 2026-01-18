import React from "react";
import { Mail, Github, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="w-full bg-primary/70 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-20 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h4 className="text-white text-xl font-bold">Ayush | Portfolio</h4>
          <p className="text-secondary mt-3 text-sm leading-relaxed">
            Full-Stack Developer • Cyber Security • Cloud Architect
          </p>
        </div>
        <div>
          <h5 className="text-white font-semibold mb-3">Contact</h5>
          <ul className="space-y-3 text-secondary">
            <li className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-purple-400" />
              <a href="mailto:your.email@example.com" className="hover:text-white transition-colors">your.email@example.com</a>
            </li>
            <li className="flex items-center gap-3">
              <Github className="w-4 h-4 text-purple-400" />
              <a href="https://github.com/yourhandle" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">github.com/yourhandle</a>
            </li>
            <li className="flex items-center gap-3">
              <Linkedin className="w-4 h-4 text-purple-400" />
              <a href="https://linkedin.com/in/yourhandle" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">linkedin.com/in/yourhandle</a>
            </li>
          </ul>
        </div>
        <div>
          <h5 className="text-white font-semibold mb-3">Get in Touch</h5>
          <p className="text-secondary text-sm mb-4">Prefer email? Reach out directly.</p>
          <a
            href="mailto:your.email@example.com"
            className="inline-block purple-gradient text-white font-bold px-5 py-3 rounded-xl shadow-2xl hover:scale-105 transition-transform"
          >
            Contact Me
          </a>
        </div>
      </div>
      <div className="mt-6 pt-6 text-center text-secondary text-xs">
        © {new Date().getFullYear()} Ayush. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
