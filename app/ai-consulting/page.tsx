'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
    Brain,
    Sparkles,
    Cpu,
    LineChart,
    CheckCircle2,
    Search,
    Wand2,
    Repeat,
    ArrowLeft,
    Terminal
} from 'lucide-react';
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function AIConsultingPage() {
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
                            Expert Service
                        </div>
                        <h1 className="text-5xl md:text-7xl font-bold mb-8 text-gradient">
                            AI Consulting & <br />Product Integration
                        </h1>
                        <p className="text-xl md:text-2xl text-muted leading-relaxed mb-12">
                            We bridge the gap between AI hype and production reality.
                            Focused on practical applications of LLMs, vision models, and intelligent automation that drive real business value.
                        </p>

                        <blockquote className="standout-quote">
                            <p>AI is a capability, not just a feature. Built for reliability, not just demos.</p>
                        </blockquote>
                    </motion.div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-20">
                        {/* Core Capabilities */}
                        <motion.section
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="glass p-10 rounded-[2.5rem] border border-white/5"
                        >
                            <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                                <Brain className="w-6 h-6 text-accent" />
                                Core Capabilities
                            </h2>
                            <div className="grid grid-cols-1 gap-6">
                                {[
                                    { title: 'LLM Orchestration', desc: 'Complex workflows using LangChain, Vercel AI SDK, or custom agents.' },
                                    { title: 'Custom Fine-Tuning', desc: 'Adapting open-source models for specific domain expertise.' },
                                    { title: 'RAG Architecture', desc: 'Secure, private knowledge retrieval systems for your data.' },
                                    { title: 'AI Infrastructure', desc: 'Cost-effective deployment and scaling of model inferencing.' },
                                ].map((item, i) => (
                                    <div key={i} className="group">
                                        <h4 className="font-semibold text-white mb-1 group-hover:text-accent transition-colors">{item.title}</h4>
                                        <p className="text-sm text-muted">{item.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </motion.section>

                        {/* Our Approach */}
                        <motion.section
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="glass p-10 rounded-[2.5rem] border border-white/5"
                        >
                            <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                                <Sparkles className="w-6 h-6 text-accent" />
                                The Production Mindset
                            </h2>
                            <p className="text-muted mb-8">We focus on the metrics that matter: latency, cost, and accuracy.</p>
                            <div className="space-y-6">
                                {[
                                    { title: 'No LLM-First Bias', desc: 'We only use AI where it definitively outperforms traditional logic.' },
                                    { title: 'Cost Optimization', desc: 'aggressive caching and model routing to minimize token spend.' },
                                    { title: 'Reliability Engineering', desc: 'Robust fallback systems and deterministic guardrails.' },
                                    { title: 'Data Privacy', desc: 'On-prem or VPC model deployments for sensitive information.' }
                                ].map((item, i) => (
                                    <div key={i}>
                                        <h4 className="font-semibold text-white mb-1">{item.title}</h4>
                                        <p className="text-sm text-muted">{item.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </motion.section>
                    </div>

                    {/* Use Cases */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-20">
                        <div>
                            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                                <Target className="w-6 h-6 text-accent" />
                                Solution Areas
                            </h3>
                            <div className="flex flex-wrap gap-3">
                                {[
                                    'Customer Support Automation',
                                    'Intelligent Document Processing',
                                    'Codebase Transformation Tools',
                                    'Predictive Operations',
                                    'Personalized Content Engines'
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
                                Iteration Cycle
                            </h3>
                            <div className="space-y-3">
                                {['Dataset preparation', 'Model selection & Evaluation', 'Prompt engineering', 'Production monitoring & Feedback loops'].map((item, i) => (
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
                        <h2 className="text-3xl font-bold mb-6">Practical AI Outcomes</h2>
                        <div className="flex flex-col md:flex-row justify-center gap-12">
                            <div>
                                <h4 className="text-accent font-mono uppercase tracking-widest text-xs mb-4">Architecture</h4>
                                <p className="text-xl font-semibold">Reliable Agentic Systems</p>
                            </div>
                            <div className="w-px h-12 bg-white/10 hidden md:block" />
                            <div>
                                <h4 className="text-accent font-mono uppercase tracking-widest text-xs mb-4">Efficiency</h4>
                                <p className="text-xl font-semibold">Token & Latency Tuning</p>
                            </div>
                            <div className="w-px h-12 bg-white/10 hidden md:block" />
                            <div>
                                <h4 className="text-accent font-mono uppercase tracking-widest text-xs mb-4">Maturity</h4>
                                <p className="text-xl font-semibold">Evaluations & Feedback</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </main>

            <Footer />
        </div>
    );
}

// Re-using some icon components from your request for clarity
const Target = ({ className }: { className?: string }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="2" />
    </svg>
);
