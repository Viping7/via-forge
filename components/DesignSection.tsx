import React from 'react';
import { motion } from 'framer-motion';
import { Network, Scaling, Database, ShieldCheck, Repeat, Code, ArrowRight } from 'lucide-react';

export const DesignSection = () => {
    return (
        <section id="system-design" className="section-container border-t border-white/5">
            <div className="flex flex-col lg:flex-row gap-16 items-start">
                <div className="lg:w-1/3">
                    <h2 className="text-3xl font-bold mb-6">System Design</h2>
                    <p className="text-muted leading-relaxed mb-8">
                        Good architecture is invisible when done right. We build systems that stay clean as they scale.
                    </p>
                    <div className="p-6 rounded-2xl glass border border-white/10 italic text-muted text-sm mb-6">
                        "We fix the bottlenecks before they become outages."
                    </div>
                    <a href="/system-design" className="inline-flex items-center gap-2 text-accent font-medium hover:gap-3 transition-all text-sm">
                        View Detailed Architecture <ArrowRight className="w-4 h-4" />
                    </a>
                </div>

                <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {[
                        { title: 'Architecture Reviews', desc: 'Identify bottlenecks and single points of failure.', icon: <Network className="w-5 h-5" /> },
                        { title: 'Scalability Planning', desc: 'Roadmaps for handling 10x - 100x traffic growth.', icon: <Scaling className="w-5 h-5" /> },
                        { title: 'Data Modeling', desc: 'Normalized and optimized data layers for speed.', icon: <Database className="w-5 h-5" /> },
                        { title: 'Infrastructure Optimization', desc: 'Reduce cloud spend without sacrificing performance.', icon: <ShieldCheck className="w-5 h-5" /> },
                        { title: 'Migration Strategy', desc: 'Safe transitions from legacy to modern stacks.', icon: <Repeat className="w-5 h-5" /> },
                        { title: 'API Design', desc: 'Clean, developer-friendly interfaces built to last.', icon: <Code className="w-5 h-5" /> },
                    ].map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.05 }}
                            whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.03)', borderColor: 'rgba(255, 255, 255, 0.1)', y: -2 }}
                            className="p-6 rounded-xl bg-white/[0.01] border border-white/5 transition-all cursor-default group"
                        >
                            <div className="text-accent mb-4 group-hover:scale-110 transition-transform">{item.icon}</div>
                            <h4 className="font-semibold mb-2 text-white/90">{item.title}</h4>
                            <p className="text-sm text-muted">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
