import React from 'react';
import { motion } from 'framer-motion';

export const Navbar = () => {
    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="fixed top-0 left-0 right-0 z-50 flex justify-center py-6"
        >
            <div className="glass px-8 py-3 rounded-full border border-white/10 flex items-center gap-8 shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
                <a href="#" className="font-bold tracking-tighter hover:scale-105 transition-transform">via<span className="text-accent"> studios</span></a>
                <div className="hidden md:flex gap-6 text-sm font-medium text-muted">
                    <a href="#ai-consulting" className="hover:text-white transition-colors">AI</a>
                    <a href="#full-stack" className="hover:text-white transition-colors">Dev</a>
                    <a href="#system-design" className="hover:text-white transition-colors">Architecture</a>
                    <a href="#about" className="hover:text-white transition-colors">About</a>
                </div>
                <a href="#contact" className="px-4 py-1.5 bg-white text-black text-xs font-bold rounded-full hover:shadow-[0_0_15px_rgba(193,60,98,0.3)] hover:scale-105 active:scale-95 transition-all">
                    Talk to us
                </a>
            </div>
        </motion.nav>
    );
};
