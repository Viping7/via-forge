'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
    Terminal as TerminalIcon,
    ShieldCheck,
    Zap,
    Layers,
    ExternalLink,
    BookOpen,
    ArrowRight
} from 'lucide-react';
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function ToolsPage() {
    const terminalLines = [
        "via learn",
        "✔ Project structure detected",
        "✔ 4 modules identified",
        "via UserController create Auth",
        "✔ Generated AuthController.ts",
        "✔ Generated AuthService.ts",
        "✔ Renamed 24 instances with case preservation",
        "Done in 0.8s"
    ];

    return (
        <div className="relative min-h-screen bg-background text-foreground selection:bg-accent selection:text-white">
            {/* Background Blobs */}
            <div className="bg-blobs">
                <div className="blob blob-1" />
                <div className="blob blob-2 opacity-10" />
                <div className="blob blob-3 opacity-10" />
            </div>

            <Navbar />

            <main className="relative z-10 pt-32 pb-20">
                <div className="section-container">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="mb-16 text-center max-w-3xl mx-auto"
                    >
                        <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gradient">Developer Tools</h1>
                        <p className="text-xl text-muted leading-relaxed">
                            Engineering tools built to remove friction, automate repetition, and maintain architectural integrity.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        {/* Tool Info */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="inline-block px-3 py-1 mb-6 text-xs font-mono tracking-widest uppercase bg-accent/20 text-accent rounded-full animate-pulse">
                                Flagship Project
                            </div>
                            <div className="flex items-center gap-4 mb-6">
                                <TerminalIcon className="w-10 h-10 text-accent" />
                                <h2 className="text-4xl font-bold text-gradient">@via-dev/via</h2>
                            </div>
                            <div className="text-lg text-muted mb-8 leading-relaxed">
                                Via helps you reuse real project patterns instead of rewriting boilerplate.
                                It learns from your existing codebase and lets you recreate modules without repeated AI calls or fragile templates.
                                <blockquote className="standout-quote mt-6">
                                    <p>Your code is the source of truth — not scaffolds, not prompts.</p>
                                </blockquote>
                            </div>

                            <div className="space-y-4 mb-10">
                                {[
                                    { text: 'Reliable pattern learning', icon: <Zap className="w-4 h-4 text-accent" /> },
                                    { text: 'Smart Renaming', icon: <ShieldCheck className="w-4 h-4 text-accent" /> },
                                    { text: 'AI-Assisted module detection(Optional)', icon: <Layers className="w-4 h-4 text-accent" /> },
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-3 text-muted">
                                        {item.icon}
                                        <span>{item.text}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="flex flex-wrap gap-4">
                                <a
                                    href="/via"
                                    className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black font-semibold rounded-lg hover:shadow-[0_0_20px_rgba(193,60,98,0.3)] transition-all hover:scale-105"
                                >
                                    <BookOpen className="w-4 h-4" />
                                    Read Documentation
                                </a>
                                <a
                                    href="https://www.npmjs.com/package/@via-dev/via"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-6 py-3 glass border border-white/10 text-white font-semibold rounded-lg hover:bg-white/5 transition-all"
                                >
                                    <ExternalLink className="w-4 h-4 text-muted" />
                                    View on NPM
                                </a>
                            </div>
                        </motion.div>

                        {/* Terminal Simulation */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="relative"
                        >
                            <div className="absolute inset-0 bg-accent/20 blur-[100px] -z-10 rounded-full" />
                            <div className="bg-[#0D0D0F] rounded-2xl border border-white/10 shadow-2xl overflow-hidden font-mono text-sm">
                                <div className="bg-white/5 px-4 py-3 border-b border-white/5 flex items-center gap-2">
                                    <div className="flex gap-1.5">
                                        <div className="w-3 h-3 rounded-full bg-red-500/20" />
                                        <div className="w-3 h-3 rounded-full bg-yellow-500/20" />
                                        <div className="w-3 h-3 rounded-full bg-green-500/20" />
                                    </div>
                                    <div className="text-[10px] text-muted ml-2 uppercase tracking-widest">via-terminal</div>
                                </div>
                                <div className="p-6 space-y-2">
                                    {terminalLines.map((line, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 1 + i * 0.4 }}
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

                    {/* Future Tools Section */}
                    {/* <div className="mt-32 pt-16 border-t border-white/5">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold mb-4">Coming Soon</h2>
                            <p className="text-muted">Tools currently in incubation at via forge.</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {[
                                { title: 'via-visualizer', desc: 'Real-time architecture dependency mapping layer.' },
                                { title: 'via-deploy', desc: 'Immutable infrastructure as code template engine.' },
                                { title: 'via-monitor', desc: 'Lightweight distributed tracing for microservices.' },
                            ].map((tool, i) => (
                                <div key={i} className="p-8 rounded-2xl glass border border-white/5 hover:border-white/10 transition-all opacity-50 grayscale hover:grayscale-0 hover:opacity-100 group">
                                    <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:text-accent transition-colors">
                                        <Layers className="w-6 h-6" />
                                    </div>
                                    <h3 className="text-xl font-bold mb-3">{tool.title}</h3>
                                    <p className="text-sm text-muted leading-relaxed">{tool.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div> */}
                </div>
            </main>

            <Footer />
        </div>
    );
}
