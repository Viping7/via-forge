'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
    DraftingCompass,
    Network,
    Database,
    ShieldCheck,
    CheckCircle2,
    Scaling,
    Activity,
    Repeat,
    ArrowLeft,
    GitBranch
} from 'lucide-react';
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function SystemDesignPage() {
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
                            Foundational Service
                        </div>
                        <h1 className="text-5xl md:text-7xl font-bold mb-8 text-gradient">
                            System Design & <br />Architecture
                        </h1>
                        <p className="text-xl md:text-2xl text-muted leading-relaxed mb-12">
                            Build systems that grow as fast as your business.
                            We design distributed architectures, data models, and infrastructure strategies that prioritize long-term stability and performance.
                        </p>

                        <blockquote className="standout-quote">
                            <p>Good architecture is expensive. Bad architecture costs everything. Design for the next order of magnitude.</p>
                        </blockquote>
                    </motion.div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-20">
                        {/* Architectural Focus */}
                        <motion.section
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="glass p-10 rounded-[2.5rem] border border-white/5"
                        >
                            <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                                <Network className="w-6 h-6 text-accent" />
                                Scalability & Performance
                            </h2>
                            <div className="grid grid-cols-1 gap-6">
                                {[
                                    { title: 'Distributed Systems', desc: 'Microservices, event-driven architectures, and serverless orchestration.' },
                                    { title: 'High-Throughput APIs', desc: 'REST, GraphQL, and gRPC interfaces built for latency-sensitive apps.' },
                                    { title: 'Database Optimization', desc: 'Query tuning, sharding, and multi-region replication strategies.' },
                                    { title: 'Caching Layers', desc: 'Edge caching, Redis strategies, and CDNs for global speed.' },
                                ].map((item, i) => (
                                    <div key={i} className="group">
                                        <h4 className="font-semibold text-white mb-1 group-hover:text-accent transition-colors">{item.title}</h4>
                                        <p className="text-sm text-muted">{item.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </motion.section>

                        {/* Engineering Strategy */}
                        <motion.section
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="glass p-10 rounded-[2.5rem] border border-white/5"
                        >
                            <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                                <GitBranch className="w-6 h-6 text-accent" />
                                Strategic Engineering
                            </h2>
                            <p className="text-muted mb-8">Moving from legacy bottlenecks to modern, decoupled systems.</p>
                            <div className="space-y-6">
                                {[
                                    { title: 'Architecture Reviews', desc: 'Deep-dive audits to find single points of failure and bottlenecks.' },
                                    { title: 'Migration Planning', desc: 'Incremental transitions from legacy stacks to modern infrastructure.' },
                                    { title: 'Security Hardening', desc: 'Identity management, VPC design, and data encryption at rest/transit.' },
                                    { title: 'Infrastructure as Code', desc: 'Terraform and CDK patterns for repeatable, safe deployments.' }
                                ].map((item, i) => (
                                    <div key={i}>
                                        <h4 className="font-semibold text-white mb-1">{item.title}</h4>
                                        <p className="text-sm text-muted">{item.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </motion.section>
                    </div>

                    {/* Operational Metrics */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-20">
                        <div>
                            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                                <Activity className="w-6 h-6 text-accent" />
                                Quality Attributes
                            </h3>
                            <div className="flex flex-wrap gap-3">
                                {[
                                    '99.99% Availability Targets',
                                    'Sub-100ms API Latency',
                                    'Auto-scaling Infrastructure',
                                    'Disaster Recovery Planning',
                                    'Cost-Optimized Cloud Spend'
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
                                Design Lifecycle
                            </h3>
                            <div className="space-y-3">
                                {['Requirements discovery', 'Trade-off analysis', 'ADR (Architecture Decision Records)', 'Load testing & Validation'].map((item, i) => (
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
                        <h2 className="text-3xl font-bold mb-6">Built for Scale</h2>
                        <div className="flex flex-col md:flex-row justify-center gap-12">
                            <div>
                                <h4 className="text-accent font-mono uppercase tracking-widest text-xs mb-4">Integrity</h4>
                                <p className="text-xl font-semibold">Decoupled Foundations</p>
                            </div>
                            <div className="w-px h-12 bg-white/10 hidden md:block" />
                            <div>
                                <h4 className="text-accent font-mono uppercase tracking-widest text-xs mb-4">Growth</h4>
                                <p className="text-xl font-semibold">10x Traffic Readiness</p>
                            </div>
                            <div className="w-px h-12 bg-white/10 hidden md:block" />
                            <div>
                                <h4 className="text-accent font-mono uppercase tracking-widest text-xs mb-4">Ownership</h4>
                                <p className="text-xl font-semibold">Extensible Blueprints</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
