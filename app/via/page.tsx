'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
    Terminal,
    Zap,
    Brain,
    Code2,
    Cpu,
    Globe,
    ShieldCheck,
    Layers,
    Command,
    ArrowRight,
    BookOpen,
    Info
} from 'lucide-react';
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function ViaDocs() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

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
                    {/* Hero Section */}
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={containerVariants}
                        className="mb-20"
                    >
                        <motion.div variants={itemVariants} className="flex items-center gap-3 mb-6">
                            <div className="p-2 rounded-lg bg-accent/10 text-accent">
                                <Terminal className="w-6 h-6" />
                            </div>
                            <span className="text-sm font-mono uppercase tracking-[0.2em] text-muted">Core CLI Tool</span>
                        </motion.div>

                        <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-bold mb-6 text-gradient" style={{ backgroundClip: 'text', WebkitBackgroundClip: 'text' }}>
                            @via-dev/via
                        </motion.h1>

                        <motion.p variants={itemVariants} className="max-w-3xl text-xl md:text-2xl text-muted leading-relaxed mb-10">
                            Reuse real project patterns instead of rewriting boilerplate.
                            Via learns from your existing code and recreates modules without repeated AI calls.
                        </motion.p>

                        <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
                            <code className="px-6 py-4 bg-white/5 border border-white/10 rounded-xl font-mono text-sm flex items-center gap-3">
                                <span className="text-accent">$</span> npm install -g @via-dev/via
                            </code>
                            <a
                                href="https://github.com/Viping7/via"
                                target="_blank"
                                className="px-6 py-4 glass border border-white/10 rounded-xl font-semibold flex items-center gap-2 hover:bg-white/5 transition-colors"
                            >
                                View on GitHub <ArrowRight className="w-4 h-4" />
                            </a>
                        </motion.div>
                    </motion.div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                        {/* Sidebar / Quick Links */}
                        <aside className="lg:col-span-1 space-y-8">
                            <div className="glass p-8 rounded-3xl border border-white/10 sticky top-32">
                                <h3 className="text-sm font-mono uppercase tracking-widest text-muted mb-6">Contents</h3>
                                <nav className="space-y-4">
                                    {[
                                        { id: 'quick-start', label: 'Quick Start' },
                                        { id: 'why-via', label: 'Why Via?' },
                                        { id: 'features', label: 'Key Features' },
                                        { id: 'commands', label: 'Command Reference' },
                                        { id: 'renaming', label: 'Smart Renaming' },
                                    ].map((link) => (
                                        <a
                                            key={link.id}
                                            href={`#${link.id}`}
                                            className="block text-muted hover:text-white transition-colors flex items-center gap-2 group"
                                        >
                                            <div className="w-1.5 h-1.5 rounded-full bg-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                                            {link.label}
                                        </a>
                                    ))}
                                </nav>
                            </div>
                        </aside>

                        {/* Content Area */}
                        <div className="lg:col-span-2 space-y-24">

                            {/* Quick Start */}
                            <section id="quick-start" className="scroll-mt-32 space-y-6">
                                <div className="flex items-center gap-3 mb-4">
                                    <Zap className="w-6 h-6 text-accent" />
                                    <h2 className="text-3xl font-bold">Quick Start</h2>
                                </div>
                                <div className="glass p-8 rounded-3xl border border-white/10 bg-white/[0.01] space-y-4 font-mono text-sm">
                                    <p className="text-muted"># Initialize in any directory</p>
                                    <p><span className="text-accent">$</span> via learn</p>
                                    <p className="text-muted mt-4"># List what has been learned</p>
                                    <p><span className="text-accent">$</span> via list</p>
                                    <p className="text-muted mt-4"># Create a new instance (e.g., Auth from User)</p>
                                    <p><span className="text-accent">$</span> via UserModule create Auth</p>
                                </div>
                            </section>

                            {/* Core Philosophy */}
                            <section id="why-via" className="scroll-mt-32 space-y-6">
                                <div className="flex items-center gap-3 mb-4">
                                    <Info className="w-6 h-6 text-accent" />
                                    <h2 className="text-3xl font-bold">Why Via exists</h2>
                                </div>
                                <p className="text-lg text-muted leading-relaxed">
                                    Reusing existing code patterns should not require repeated AI calls.
                                    Via solves the unpredictability of AI scaffolds by making your own code the source of truth.
                                </p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                                    <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
                                        <h4 className="font-semibold mb-2">The old way</h4>
                                        <p className="text-sm text-zinc-500">Prompts, unpredictable output, and per-generation token costs.</p>
                                    </div>
                                    <div className="p-6 rounded-2xl bg-accent/5 border border-accent/10">
                                        <h4 className="font-semibold mb-2 text-accent">The Via way</h4>
                                        <p className="text-sm text-zinc-400">Deterministic generation using your own verified project structures.</p>
                                    </div>
                                </div>
                            </section>

                            {/* Key Features */}
                            <section id="features" className="scroll-mt-32 space-y-8">
                                <div className="flex items-center gap-3 mb-4">
                                    <Layers className="w-6 h-6 text-accent" />
                                    <h2 className="text-3xl font-bold">Key Features</h2>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {[
                                        { title: 'Pattern Learning', desc: 'Extract any folder or component as a reusable module.', icon: <BookOpen className="w-5 h-5" /> },
                                        { title: 'Smart Renaming', desc: 'Intelligent casing preservation (Pascal, camel, kebab).', icon: <Code2 className="w-5 h-5" /> },
                                        { title: 'Optional AI', desc: 'AI is used for discovery only, never for generation.', icon: <Brain className="w-5 h-5" /> },
                                        { title: 'Zero Dependency', desc: 'Once learned, Via works offline with no token costs.', icon: <ShieldCheck className="w-5 h-5" /> },
                                    ].map((feat, i) => (
                                        <div key={i} className="p-6 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                                            <div className="text-accent mb-4">{feat.icon}</div>
                                            <h4 className="font-semibold mb-2">{feat.title}</h4>
                                            <p className="text-sm text-muted">{feat.desc}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* Commands */}
                            <section id="commands" className="scroll-mt-32 space-y-8">
                                <div className="flex items-center gap-3 mb-4">
                                    <Command className="w-6 h-6 text-accent" />
                                    <h2 className="text-3xl font-bold">Command Reference</h2>
                                </div>
                                <div className="space-y-4">
                                    {[
                                        { cmd: 'via learn [path]', desc: 'Point Via to a folder to learn a new pattern.' },
                                        { cmd: 'via list', desc: 'See everything Via has learned so far.' },
                                        { cmd: 'via <module> create <name>', desc: 'Create a new instance of a module.' },
                                        { cmd: 'via ui', desc: 'Launch the browser-based dashboard.' },
                                        { cmd: 'via config', desc: 'Configure your preferred AI provider.' },
                                    ].map((item, i) => (
                                        <div key={i} className="flex flex-col md:flex-row md:items-center justify-between p-6 rounded-2xl border border-white/5 gap-4">
                                            <code className="text-accent font-mono text-sm">{item.cmd}</code>
                                            <span className="text-sm text-muted">{item.desc}</span>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* Smart Renaming */}
                            <section id="renaming" className="scroll-mt-32 space-y-8">
                                <div className="flex items-center gap-3 mb-4">
                                    <Cpu className="w-6 h-6 text-accent" />
                                    <h2 className="text-3xl font-bold">Smart Renaming in Action</h2>
                                </div>
                                <p className="text-muted">
                                    Via understands the context of your variables and files.
                                    When you create a new module, it maps cases automatically:
                                </p>
                                <div className="glass overflow-hidden rounded-3xl border border-white/10">
                                    <table className="w-full text-left text-sm">
                                        <thead className="bg-white/5 text-muted font-mono text-xs uppercase tracking-widest">
                                            <tr>
                                                <th className="px-6 py-4 font-medium">Pattern Case</th>
                                                <th className="px-6 py-4 font-medium">Original (User)</th>
                                                <th className="px-6 py-4 font-medium">New (Auth)</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-white/5">
                                            <tr>
                                                <td className="px-6 py-4 text-muted">PascalCase</td>
                                                <td className="px-6 py-4 font-mono">UserComponent</td>
                                                <td className="px-6 py-4 font-mono text-accent">AuthComponent</td>
                                            </tr>
                                            <tr>
                                                <td className="px-6 py-4 text-muted">camelCase</td>
                                                <td className="px-6 py-4 font-mono">userService</td>
                                                <td className="px-6 py-4 font-mono text-accent">authService</td>
                                            </tr>
                                            <tr>
                                                <td className="px-6 py-4 text-muted">kebab-case</td>
                                                <td className="px-6 py-4 font-mono">user-model.ts</td>
                                                <td className="px-6 py-4 font-mono text-accent">auth-model.ts</td>
                                            </tr>
                                            <tr>
                                                <td className="px-6 py-4 text-muted">SCREAMING_SNAKE</td>
                                                <td className="px-6 py-4 font-mono">USER_ID</td>
                                                <td className="px-6 py-4 font-mono text-accent">AUTH_ID</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </section>

                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
