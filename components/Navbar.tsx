import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="fixed top-0 left-0 right-0 z-50 flex justify-center py-6 pointer-events-none"
        >
            <div className={`
                ${scrolled ? 'bg-white shadow-xl py-2' : 'glass py-3 shadow-[0_4px_30px_rgba(0,0,0,0.5)]'}
                px-8 rounded-full border transition-all duration-300 flex items-center gap-8 pointer-events-auto
                ${scrolled ? 'border-zinc-200' : 'border-white/10'}
            `}>
                <a href="/" className={`
                    text-xl tracking-tighter hover:scale-105 transition-all flex gap-0 items-center
                    ${scrolled ? 'text-black' : 'text-white'}
                `}>
                    <img src="/logo.svg" alt="logo" className='w-14 mb-[3px]' /> forge
                </a>

                <div className={`
                    hidden md:flex gap-6 text-sm font-medium transition-colors
                    ${scrolled ? 'text-zinc-600' : 'text-muted'}
                `}>
                    <a href="/#services" className={`${scrolled ? 'hover:text-black' : 'hover:text-white'} transition-colors`}>Services</a>
                    <a href="/tools" className={`${scrolled ? 'hover:text-black' : 'hover:text-white'} transition-colors`}>Tools</a>
                    <a href="/#about" className={`${scrolled ? 'hover:text-black' : 'hover:text-white'} transition-colors`}>About</a>
                    <a href="/#contact" className={`${scrolled ? 'hover:text-black' : 'hover:text-white'} transition-colors`}>Contact</a>
                </div>

                <a href="/#contact" className={`
                    px-4 py-1.5 text-xs font-bold rounded-full transition-all hover:scale-105 active:scale-95
                    ${scrolled ? 'bg-black text-white hover:shadow-lg' : 'bg-white text-black hover:shadow-[0_0_15px_rgba(193,60,98,0.3)]'}
                `}>
                    Talk to us
                </a>
            </div>
        </motion.nav>
    );
};
