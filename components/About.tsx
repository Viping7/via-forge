import React from 'react';
import { Rocket, Shield, Users } from 'lucide-react';
import { motion } from 'framer-motion';

export const About = () => {
    return (
        <section id="about" className="section-container border-t border-white/5">
            <div className="max-w-3xl">
                <h2 className="text-3xl font-bold mb-8">Small Studio, Big Impact</h2>
                <div className="space-y-6 text-lg text-muted leading-relaxed">
                    <p>
                        We are a small, engineer-led studio focused on building reliable tools and systems. We don't have project managers—you talk directly to the engineers building your product.
                    </p>
                    <p>
                        With over 10 years of experience in production environments, we emphasize simplicity and maintainability. We believe that the best code is the code that's easy to delete or replace.
                    </p>
                </div>
                <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="p-6 rounded-2xl glass border border-white/5"
                    >
                        <Rocket className="w-6 h-6 text-accent mb-4" />
                        <div className="text-3xl font-bold text-white mb-2">10+</div>
                        <div className="text-sm text-muted uppercase tracking-wider font-mono">Years Experience</div>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="p-6 rounded-2xl glass border border-white/5"
                    >
                        <Shield className="w-6 h-6 text-accent mb-4" />
                        <div className="text-3xl font-bold text-white mb-2">50+</div>
                        <div className="text-sm text-muted uppercase tracking-wider font-mono">Systems Built</div>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="p-6 rounded-2xl glass border border-white/5"
                    >
                        <Users className="w-6 h-6 text-accent mb-4" />
                        <div className="text-3xl font-bold text-white mb-2">100%</div>
                        <div className="text-sm text-muted uppercase tracking-wider font-mono">Engineer-Led</div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
