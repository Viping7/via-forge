import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Cpu, Terminal, LineChart, ArrowRight } from 'lucide-react';

export const AISection = () => {
    return (
        <section id="ai-consulting" className="section-container">
            <div className="mb-16">
                <h2 className="text-3xl font-bold mb-4">AI Consulting</h2>
                <p className="text-muted text-lg max-w-2xl">
                    AI should reduce effort—not add complexity. Practical AI integrations designed for real production use.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { title: 'AI Feature Integration', desc: 'LLMs, vision, and automation features.', icon: <Sparkles className="w-5 h-5 text-accent" /> },
                    { title: 'Workflow Automation', desc: 'Process optimization using intelligent agents.', icon: <Cpu className="w-5 h-5 text-accent" /> },
                    { title: 'AI-Assisted DX', desc: 'Developer tooling enhanced by machine learning.', icon: <Terminal className="w-5 h-5 text-accent" /> },
                    { title: 'Optimization', desc: 'Cost, latency, and reliability tuning for AI assets.', icon: <LineChart className="w-5 h-5 text-accent" /> },
                ].map((item, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                        whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.04)', scale: 1.02 }}
                        className="p-6 rounded-xl border border-white/5 transition-all cursor-default relative overflow-hidden group"
                    >
                        <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 blur-2xl rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-accent/10 transition-colors" />
                        <div className="mb-4">{item.icon}</div>
                        <h4 className="font-semibold mb-2">{item.title}</h4>
                        <p className="text-sm text-muted leading-relaxed">{item.desc}</p>
                    </motion.div>
                ))}
            </div>

            <div className="mt-12 p-8 glass rounded-2xl border border-white/10 flex flex-col md:flex-row items-center justify-between gap-8">
                <div>
                    <h3 className="text-xl font-semibold mb-2">Our Approach</h3>
                    <p className="text-muted">Use-case driven, privacy-aware, and production-ready by default.</p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                    <div className="px-4 py-2 rounded bg-white/5 border border-white/10 text-xs font-mono">Privacy-First</div>
                    <div className="px-4 py-2 rounded bg-white/5 border border-white/10 text-xs font-mono">LLM-Agnostic</div>
                    <a href="/ai-consulting" className="sm:ml-4 inline-flex items-center gap-2 text-accent font-medium hover:gap-3 transition-all text-sm">
                        Detailed Service <ArrowRight className="w-4 h-4" />
                    </a>
                </div>
            </div>
        </section>
    );
};
