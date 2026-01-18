import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import { styles } from '../styles';
import { navLinks } from '../constants';
// import { logo, menu, close } from '../assets'; 
// Using lucide-react for icons as we don't have menu/close svgs yet, or we'll assume they exist/generate them.
// For now, I'll use text for logo and standard HTML/CSS for update later or generate assets.
// Actually, I'll generate the logo and icons in a moment. For now, basic placeholder.
import { Menu, X } from 'lucide-react';

const Navbar = () => {
    const [active, setActive] = useState('');
    const [toggle, setToggle] = useState(false);

    return (
        <nav
            className={`${styles.paddingX} w-full flex items-center py-10 fixed top-0 z-20 bg-primary/95 backdrop-blur-xl border-b border-purple-500/20 shadow-2xl`}
        >
            <div className='w-full flex justify-between items-center max-w-7xl mx-auto'>
                <Link
                    to='/'
                    className='flex items-center gap-2'
                    onClick={() => {
                        setActive("");
                        window.scrollTo(0, 0);
                    }}
                >
                    {/* <img src={logo} alt='logo' className='w-9 h-9 object-contain' /> */}
                    <div className='w-14 h-14 purple-gradient rounded-full flex items-center justify-center font-bold text-white shadow-2xl text-2xl hover:scale-110 transition-transform'>A</div>
                    <p className='text-white text-[22px] font-bold cursor-pointer flex '>
                        Ayush &nbsp;
                        <span className='sm:block hidden'>| Portfolio</span>
                    </p>
                </Link>

                {/* Desktop Navigation */}
                <ul className='list-none hidden sm:flex flex-row gap-10'>
                    {navLinks.map((link) => (
                        <li
                            key={link.id}
                            className={`${
                                active === link.title ? "text-white" : "text-secondary"
                            } hover:text-white text-[19px] font-medium cursor-pointer transition-colors`}
                            onClick={() => setActive(link.title)}
                        >
                            <a href={`#${link.id}`}>{link.title}</a>
                        </li>
                    ))}
                </ul>

                {/* Mobile Navigation */}
                <div className='sm:hidden flex flex-1 justify-end items-center'>
                    <div onClick={() => setToggle(!toggle)} className="cursor-pointer">
                        {toggle ? <X color="white" /> : <Menu color="white" />}
                    </div>

                    <div
                        className={`${!toggle ? "hidden" : "flex"
                            } p-6 purple-gradient absolute top-20 right-0 mx-4 my-2 min-w-[140px] z-10 rounded-xl border border-purple-500/30 shadow-2xl backdrop-blur-md`}
                    >
                        <ul className='list-none flex justify-end items-start flex-1 flex-col gap-4'>
                            {navLinks.map((link) => (
                                <li
                                    key={link.id}
                                    className={`font-poppins font-medium cursor-pointer text-[16px] ${active === link.title ? "text-white" : "text-secondary"
                                        }`}
                                    onClick={() => {
                                        setToggle(!toggle);
                                        setActive(link.title);
                                    }}
                                >
                                    <a href={`#${link.id}`}>{link.title}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
