import React from 'react';
import { motion } from 'framer-motion';
import { Terminal as TerminalIcon, ShieldCheck, Zap, Layers, ExternalLink } from 'lucide-react';

export const FeaturedTool = () => {
    return (
        <section className="section-container bg-accent/5 rounded-[3rem] my-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="inline-block px-3 py-1 mb-6 text-xs font-mono tracking-widest uppercase bg-accent/20 text-accent rounded-full animate-pulse">
                        Featured Tool
                    </div>
                    <div className="flex items-center gap-3 mb-4">
                        <TerminalIcon className="w-8 h-8 text-accent" />
                        <h2 className="text-4xl font-bold text-gradient">via-forge</h2>
                    </div>
                    <p className="text-lg text-muted mb-8 leading-relaxed">
                        The foundation for production-ready engineering. `via-forge` is a lightweight CLI and library designed to streamline the initialization and management of complex web architectures.
                    </p>
                    <ul className="space-y-4 mb-10">
                        {[
                            { text: 'Zero-config boilerplate generation', icon: <Zap className="w-4 h-4 text-accent" /> },
                            { text: 'Built-in security best practices', icon: <ShieldCheck className="w-4 h-4 text-accent" /> },
                            { text: 'First-class TypeScript support', icon: <Layers className="w-4 h-4 text-accent" /> },
                        ].map((item, i) => (
                            <motion.li
                                key={i}
                                initial={{ opacity: 0, x: -10 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3 + i * 0.1 }}
                                className="flex items-center gap-3 text-muted"
                            >
                                {item.icon}
                                {item.text}
                            </motion.li>
                        ))}
                    </ul>
                    <a
                        href="https://www.npmjs.com/package/via-forge"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black font-semibold rounded-lg hover:shadow-[0_0_20px_rgba(193,60,98,0.3)] transition-all hover:scale-105"
                    >
                        View on NPM
                        <ExternalLink className="w-4 h-4" />
                    </a>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="glass rounded-2xl p-8 border border-white/10 font-mono text-sm overflow-hidden relative"
                >
                    <div className="flex gap-2 mb-6">
                        <div className="w-3 h-3 rounded-full bg-red-500/50" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                        <div className="w-3 h-3 rounded-full bg-green-500/50" />
                    </div>
                    <div className="space-y-2">
                        <p className="text-muted text-xs mb-4"># Install the package</p>
                        <p className="text-white">
                            <span className="text-accent">$</span> npx via-forge init my-project
                        </p>
                        <p className="text-muted mt-6 text-xs"># Select template</p>
                        <p className="text-white">? Which template do you want to use? <br />
                            <motion.span
                                initial={{ opacity: 0 }}
                                animate={{ opacity: [0, 1, 0] }}
                                transition={{ repeat: Infinity, duration: 1 }}
                                className="inline-block"
                            >
                                <span className="text-accent">❯ Next.js + Tailwind (v4)</span>
                            </motion.span><br />
                            &nbsp;&nbsp;Express API<br />
                            &nbsp;&nbsp;Python Backend
                        </p>
                        <motion.p
                            initial={{ opacity: 0, y: 5 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 1 }}
                            className="text-green-400 mt-6"
                        >
                            ✔ Project initialized successfully
                        </motion.p>
                    </div>
                    <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-accent/20 blur-[100px] rounded-full" />
                </motion.div>
            </div>
        </section>
    );
};
