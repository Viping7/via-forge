import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Brain, Layout, DraftingCompass, CheckCircle2 } from 'lucide-react';

const services = [
    {
        title: 'Developer Tools',
        description: 'Focused tools that remove friction from everyday development.',
        icon: <Code2 className="w-6 h-6" />,
    },
    {
        title: 'AI Consulting',
        description: 'Practical AI integrations designed for real production use.',
        icon: <Brain className="w-6 h-6" />,
    },
    {
        title: 'Full-Stack Development',
        description: 'End-to-end product engineering from frontend to infrastructure.',
        icon: <Layout className="w-6 h-6" />,
    },
    {
        title: 'System Design',
        description: 'Scalable, maintainable architectures built for long-term growth.',
        icon: <DraftingCompass className="w-6 h-6" />,
    },
];

export const Services = () => {
    return (
        <section className="section-container">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {services.map((service, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        whileHover={{ y: -5, borderColor: 'rgba(255, 255, 255, 0.2)' }}
                        className="p-8 rounded-2xl glass border border-white/5 transition-all group cursor-default"
                    >
                        <div className="w-12 h-12 rounded-lg bg-accent/10 text-accent flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                            {service.icon}
                        </div>
                        <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                        <p className="text-muted leading-relaxed">{service.description}</p>
                    </motion.div>
                ))}
            </div>

            <div className="mt-20 pt-20 border-t border-white/5">
                <h2 className="text-3xl font-bold mb-12">Our Values</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {[
                        'Engineer-led studio',
                        'Production-first mindset',
                        'No over-engineering',
                        'Tools we build are tools we use'
                    ].map((val, i) => (
                        <div key={i} className="flex items-center gap-3">
                            <CheckCircle2 className="w-4 h-4 text-accent" />
                            <span className="text-muted font-medium">{val}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
