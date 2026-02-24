'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
    Zap,
    Cpu,
    Server,
    Cloud,
    CheckCircle2,
    Rocket,
    Target,
    Repeat,
    ArrowLeft
} from 'lucide-react';
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function ApplicationEngineeringPage() {
    return (
        <div className="relative min-h-screen bg-background text-foreground selection:bg-accent selection:text-white">
            <div className="bg-blobs">
                <div className="blob blob-1" />
                <div className="blob blob-2 opacity-10" />
                <div className="blob blob-3 opacity-10" />
            </div>

            <Navbar />

            <main className="relative z-10 pt-32 pb-20">
                <div className="section-container">
                    <div className="mb-12">
                        <a href="/#" className="inline-flex items-center gap-2 text-sm text-muted hover:text-white transition-colors">
                            <ArrowLeft className="w-4 h-4" /> Back to Home
                        </a>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="max-w-4xl"
                    >
                        <div className="inline-block px-3 py-1 mb-6 text-xs font-mono tracking-widest uppercase bg-accent/20 text-accent rounded-full">
                            Engineering Service
                        </div>
                        <h1 className="text-5xl md:text-7xl font-bold mb-8 text-gradient">
                            AI-Assisted <br />Application Engineering
                        </h1>
                        <p className="text-xl md:text-2xl text-muted leading-relaxed mb-12">
                            We build and iterate on applications quickly using AI-assisted engineering workflows.
                            The goal is speed without sacrificing structure—moving from idea to usable software in days, not months.
                        </p>

                        <blockquote className="standout-quote">
                            <p>Built fast. Designed to last.</p>
                        </blockquote>
                    </motion.div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-20">
                        {/* What This Covers */}
                        <motion.section
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="glass p-10 rounded-[2.5rem] border border-white/5"
                        >
                            <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                                <Rocket className="w-6 h-6 text-accent" />
                                What This Covers
                            </h2>
                            <div className="grid grid-cols-1 gap-4">
                                {[
                                    'Rapid web application development',
                                    'AI-assisted backend and API generation',
                                    'Internal tools and operational apps',
                                    'Prototypes that can evolve into production systems',
                                    'Fast integrations with third-party services',
                                    'Automation-first application logic'
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-4 text-muted group">
                                        <div className="w-1.5 h-1.5 rounded-full bg-accent/30 group-hover:bg-accent transition-colors" />
                                        <span className="group-hover:text-white transition-colors">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.section>

                        {/* How AI is Used */}
                        <motion.section
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="glass p-10 rounded-[2.5rem] border border-white/5"
                        >
                            <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                                <Cpu className="w-6 h-6 text-accent" />
                                How AI is Used
                            </h2>
                            <p className="text-muted mb-8 italic">AI is used to increase velocity—not to reduce quality.</p>
                            <div className="space-y-6">
                                {[
                                    { title: 'Accelerated Scaffolding', desc: 'Instant code generation for standard patterns.' },
                                    { title: 'Faster Iteration', desc: 'Rapid refactoring and feature additions.' },
                                    { title: 'Automated Testing', desc: 'AI-assisted validation and test suite generation.' },
                                    { title: 'Process Automation', desc: 'Eliminating repetitive engineering overhead.' }
                                ].map((item, i) => (
                                    <div key={i}>
                                        <h4 className="font-semibold text-white mb-1">{item.title}</h4>
                                        <p className="text-sm text-muted">{item.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </motion.section>
                    </div>

                    {/* Engagement & Use Cases */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-20">
                        <div>
                            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                                <Target className="w-6 h-6 text-accent" />
                                Ideal Use Cases
                            </h3>
                            <div className="flex flex-wrap gap-3">
                                {[
                                    'MVPs & Proof-of-concepts',
                                    'Internal tools needed "yesterday"',
                                    'Founder-led products exploring ideas',
                                    'Teams needing fast technical execution'
                                ].map((item, i) => (
                                    <div key={i} className="px-5 py-3 rounded-xl bg-white/5 border border-white/10 text-muted">
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                                <Repeat className="w-6 h-6 text-accent" />
                                Engagement Style
                            </h3>
                            <div className="space-y-3">
                                {['Short cycles', 'Clear scope', 'Working software quickly', 'Iterate based on real usage'].map((item, i) => (
                                    <div key={i} className="flex items-center gap-3 text-muted">
                                        <CheckCircle2 className="w-4 h-4 text-accent" />
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Output Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mt-32 p-12 rounded-[3rem] bg-accent/5 border border-accent/10 text-center"
                    >
                        <h2 className="text-3xl font-bold mb-6">The Output</h2>
                        <div className="flex flex-col md:flex-row justify-center gap-12">
                            <div>
                                <h4 className="text-accent font-mono uppercase tracking-widest text-xs mb-4">Code</h4>
                                <p className="text-xl font-semibold">Clean, extensible codebases</p>
                            </div>
                            <div className="w-px h-12 bg-white/10 hidden md:block" />
                            <div>
                                <h4 className="text-accent font-mono uppercase tracking-widest text-xs mb-4">Deployment</h4>
                                <p className="text-xl font-semibold">Deployment-ready apps</p>
                            </div>
                            <div className="w-px h-12 bg-white/10 hidden md:block" />
                            <div>
                                <h4 className="text-accent font-mono uppercase tracking-widest text-xs mb-4">Evolution</h4>
                                <p className="text-xl font-semibold">Clear handoff or iterate</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
