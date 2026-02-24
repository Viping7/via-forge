import React from 'react';
import { motion } from 'framer-motion';

export const Hero = () => {
    return (
        <section className="section-container min-h-[80vh] flex flex-col justify-center items-center text-center overflow-hidden relative">
            {/* Abstract Background Element */}
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 blur-[120px] rounded-full -z-10"
            />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-block px-3 py-1 mb-6 text-xs font-mono tracking-widest uppercase border border-white/10 rounded-full glass text-muted"
            >
                Engineering Studio
            </motion.div>
            <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-gradient"
            >
                We build tools and systems <br /> for modern web teams.
            </motion.h1>
            <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="max-w-2xl text-lg md:text-xl text-muted mb-10"
            >
                Developer tools, AI solutions, and scalable architectures—built by senior engineers.
            </motion.p>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4"
            >
                <button className="px-8 py-4 bg-white text-black font-semibold rounded-lg hover:shadow-[0_0_20px_rgba(193,60,98,0.4)] transition-all hover:scale-105 active:scale-95">
                    Book a consultation
                </button>
                <button className="px-8 py-4 glass text-white font-semibold rounded-lg hover:bg-white/10 transition-all border border-white/10 active:scale-95">
                    Work with us
                </button>
            </motion.div>
        </section>
    );
};
