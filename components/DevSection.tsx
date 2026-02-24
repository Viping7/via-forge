import React from 'react';
import { motion } from 'framer-motion';
import { Server, Cloud, Zap, Cpu, ArrowRight } from 'lucide-react';

export const DevSection = () => {
    return (
        <section id="application-engineering" className="section-container border-t border-white/5">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                <div>
                    <h2 className="text-3xl font-bold mb-8">AI-Assisted Application Engineering</h2>
                    <p className="text-muted text-lg mb-6 leading-relaxed">
                        Rapid application development using AI-driven workflows and automation. We move from idea to usable software in days, not months.
                    </p>
                    <div className="mb-10">
                        <blockquote className="standout-quote">
                            <p>Speed without sacrificing structure—built fast, designed to last.</p>
                        </blockquote>
                    </div>

                    <div className="space-y-6">
                        {[
                            { label: 'Rapid Development', text: 'Accelerated web app development and scaffolding.', icon: <Zap className="w-4 h-4" /> },
                            { label: 'AI Generation', text: 'Assisted backend and API generation for velocity.', icon: <Cpu className="w-4 h-4" /> },
                            { label: 'Internal Tools', text: 'Operational apps and prototypes that scale.', icon: <Server className="w-4 h-4" /> },
                            { label: 'Automation', text: 'Application logic built with an automation-first approach.', icon: <Cloud className="w-4 h-4" /> },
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

                <div className="space-y-8">
                    <div className="bg-white/[0.02] p-8 rounded-3xl border border-white/5 h-fit">
                        <h3 className="text-xl font-semibold mb-6">Execution Style</h3>
                        <ul className="space-y-4">
                            {[
                                'Short cycles & clear scope',
                                'Working software delivered quickly',
                                'Iterate based on real-world usage',
                                'Clean, extensible codebases'
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 text-muted border-b border-white/5 pb-4 last:border-0 last:pb-0">
                                    <div className="w-1.5 h-1.5 rounded-full bg-accent/40" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="p-8 rounded-3xl border border-accent/20 bg-accent/5">
                        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                            Ideal for...
                        </h3>
                        <div className="grid grid-cols-1 gap-3">
                            {['Early-stage MVPs', 'Internal Tools', 'Founder-led prototypes', 'Fast technical execution'].map((text, i) => (
                                <div key={i} className="px-4 py-2 rounded-lg bg-white/5 text-sm text-muted">
                                    {text}
                                </div>
                            ))}
                        </div>
                    </div>
                    <a href="/application-engineering" className="inline-flex items-center gap-2 text-accent font-medium hover:gap-3 transition-all">
                        View Service Details <ArrowRight className="w-4 h-4" />
                    </a>
                </div>
            </div>
        </section>
    );
};
