import React from 'react';
import { Mail, Calendar, Send } from 'lucide-react';
import { motion } from 'framer-motion';

export const Contact = () => {
    return (
        <section id="contact" className="section-container border-t border-white/5">
            <div className="max-w-4xl mx-auto text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-8 text-gradient">Have a problem worth solving?</h2>
                    <p className="text-xl text-muted mb-12 max-w-2xl mx-auto">
                        We skip the complex forms. Let's discuss your next tool, system, or architectural challenge directly.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                        <a
                            href="mailto:vipin.vipin.g498@gmail.com"
                            className="flex items-center gap-3 px-8 py-4 bg-white text-black font-bold rounded-xl hover:shadow-[0_0_25px_rgba(193,60,98,0.4)] hover:scale-105 active:scale-95 transition-all w-full sm:w-auto justify-center"
                        >
                            <Mail className="w-5 h-5" />
                            Email us directly
                        </a>
                        <a
                            href="https://calendly.com/vipin-vipin-g498/30min"
                            target="_blank"
                            className="flex items-center gap-3 px-8 py-4 glass border border-white/10 text-white font-bold rounded-xl hover:bg-white/5 hover:scale-105 active:scale-95 transition-all w-full sm:w-auto justify-center"
                        >
                            <Calendar className="w-5 h-5 text-accent" />
                            Book a 30m Intro Call
                        </a>
                    </div>

                    <div className="mt-16 pt-16 border-t border-white/5">
                        <p className="text-sm font-mono uppercase tracking-[0.3em] text-zinc-500 mb-6">Or follow our progress</p>
                        <div className="flex justify-center gap-8 text-muted">
                            <a href="https://github.com/viping7/via" target="_blank" className="hover:text-accent transition-colors font-medium">GitHub</a>
                            <a href="https://www.linkedin.com/in/vipin-gopinath7/" className="hover:text-accent transition-colors font-medium">LinkedIn</a>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
