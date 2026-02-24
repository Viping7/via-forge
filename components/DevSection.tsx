import React from 'react';
import { motion } from 'framer-motion';
import { Laptop, Server, Cloud, Zap } from 'lucide-react';

export const DevSection = () => {
    return (
        <section id="full-stack" className="section-container border-t border-white/5">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                <div>
                    <h2 className="text-3xl font-bold mb-8">Full-Stack Development</h2>
                    <p className="text-muted text-lg mb-10 leading-relaxed">
                        From idea to production—without hand-offs. We take ownership of the entire engineering stack.
                    </p>

                    <div className="space-y-6">
                        {[
                            { label: 'Frontend', text: 'React, Next.js, and modern CSS architectures.', icon: <Laptop className="w-4 h-4" /> },
                            { label: 'Backend', text: 'Scalable services, APIs, and real-time systems.', icon: <Server className="w-4 h-4" /> },
                            { label: 'Cloud Infrastructure', text: 'Infrastructure as Code and CI/CD pipelines.', icon: <Cloud className="w-4 h-4" /> },
                            { label: 'Performance', text: 'Reliability and scalability tuning at every layer.', icon: <Zap className="w-4 h-4" /> },
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                className="flex gap-4 group"
                            >
                                <div className="p-2 rounded-lg bg-white/5 text-accent transition-transform group-hover:scale-110 h-fit">
                                    {item.icon}
                                </div>
                                <div>
                                    <h4 className="font-semibold text-white/90 group-hover:text-accent transition-colors">{item.label}</h4>
                                    <p className="text-muted text-sm">{item.text}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <div className="bg-white/[0.02] p-8 rounded-3xl border border-white/5 h-fit lg:mt-12">
                    <h3 className="text-xl font-semibold mb-6">Engagement Models</h3>
                    <ul className="space-y-4">
                        {[
                            'MVP Development for Startups',
                            'Complex Product Extensions',
                            'Critical Technical Rewrites',
                            'Long-term Engineering Partnerships'
                        ].map((item, i) => (
                            <li key={i} className="flex items-center gap-3 text-muted border-b border-white/5 pb-4 last:border-0 last:pb-0">
                                <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
};
