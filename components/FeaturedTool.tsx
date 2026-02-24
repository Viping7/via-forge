import { motion } from 'framer-motion';
import { Terminal as TerminalIcon, ShieldCheck, Zap, Layers, ArrowRight } from 'lucide-react';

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
                        <h2 className="text-4xl font-bold text-gradient">@via-dev/via</h2>
                    </div>
                    <div className="text-lg text-muted mb-8 leading-relaxed">
                        Via helps you reuse real project patterns instead of rewriting boilerplate.
                        It learns from your existing codebase and lets you recreate modules without repeated AI calls or fragile templates.
                        <blockquote className="standout-quote mt-6">
                            <p>Your code is the source of truth — not scaffolds, not prompts.</p>
                        </blockquote>
                    </div>
                    <ul className="space-y-4 mb-10">
                        {[
                            { text: 'Reliable pattern learning', icon: <Zap className="w-4 h-4 text-accent" /> },
                            { text: 'Smart Renaming', icon: <ShieldCheck className="w-4 h-4 text-accent" /> },
                            { text: 'AI-Assisted module detection(Optional)', icon: <Layers className="w-4 h-4 text-accent" /> },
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
                        href="/tools"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black font-semibold rounded-lg hover:shadow-[0_0_20px_rgba(193,60,98,0.3)] transition-all hover:scale-105"
                    >
                        Learn More
                        <ArrowRight className="w-4 h-4" />
                    </a>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative"
                >
                    <div className="absolute inset-0 bg-accent/20 blur-[100px] -z-10 rounded-full" />
                    <div className="bg-[#0D0D0F] rounded-2xl border border-white/10 shadow-2xl overflow-hidden font-mono text-sm min-h-[300px]">
                        <div className="bg-white/5 px-4 py-3 border-b border-white/5 flex items-center gap-2">
                            <div className="flex gap-1.5">
                                <div className="w-3 h-3 rounded-full bg-red-500/20" />
                                <div className="w-3 h-3 rounded-full bg-yellow-500/20" />
                                <div className="w-3 h-3 rounded-full bg-green-500/20" />
                            </div>
                            <div className="text-[10px] text-muted ml-2 uppercase tracking-widest">via-terminal</div>
                        </div>
                        <div className="p-6 space-y-2">
                            {[
                                "via learn",
                                "✔ Project structure detected",
                                "✔ 4 modules identified",
                                "via UserController create Auth",
                                "✔ Generated AuthController.ts",
                                "✔ Generated AuthService.ts",
                                "✔ Renamed 24 instances with case preservation",
                                "Done in 0.8s"
                            ].map((line, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -10 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.5 + i * 0.3 }}
                                    className={line.startsWith('✔') ? 'text-green-400' : line.startsWith('via') ? 'text-accent' : 'text-zinc-400'}
                                >
                                    {line.startsWith('via') && <span className="text-zinc-600 mr-2">$</span>}
                                    {line}
                                </motion.div>
                            ))}
                            <motion.div
                                animate={{ opacity: [0, 1] }}
                                transition={{ duration: 0.8, repeat: Infinity }}
                                className="inline-block w-2 h-4 bg-accent ml-1 translate-y-0.5"
                            />
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
