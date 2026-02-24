import React from 'react';
import { Mail, Calendar, Send } from 'lucide-react';
import { motion } from 'framer-motion';

export const Contact = () => {
    return (
        <section id="contact" className="section-container border-t border-white/5">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                <div>
                    <h2 className="text-4xl font-bold mb-6 text-gradient">Have a problem <br />worth solving?</h2>
                    <p className="text-lg text-muted mb-10">
                        Let's discuss your next tool, system, or architectural challenge.
                    </p>
                    <div className="space-y-6">
                        <div className="flex items-center gap-4 text-muted hover:text-white transition-colors cursor-pointer group">
                            <div className="w-10 h-10 rounded-full glass flex items-center justify-center border border-white/10 group-hover:border-accent/50 transition-colors">
                                <Mail className="w-5 h-5" />
                            </div>
                            <span>hello@viastudios.engineer</span>
                        </div>
                        <div className="flex items-center gap-4 text-muted hover:text-white transition-colors cursor-pointer group">
                            <div className="w-10 h-10 rounded-full glass flex items-center justify-center border border-white/10 group-hover:border-accent/50 transition-colors">
                                <Calendar className="w-5 h-5" />
                            </div>
                            <span>Book a 30m Intro Call</span>
                        </div>
                    </div>
                </div>

                <form className="glass p-8 rounded-3xl border border-white/10 space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-mono uppercase text-muted tracking-widest">Name</label>
                            <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-accent transition-colors" placeholder="Vipin" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-mono uppercase text-muted tracking-widest">Email</label>
                            <input type="email" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-accent transition-colors" placeholder="vipin@example.com" />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-mono uppercase text-muted tracking-widest">Company (Optional)</label>
                        <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-accent transition-colors" placeholder="Acme Inc." />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-mono uppercase text-muted tracking-widest">Message</label>
                        <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-accent transition-colors" placeholder="Tell us about your project..."></textarea>
                    </div>
                    <button className="w-full py-4 bg-white text-black font-bold rounded-lg hover:shadow-[0_0_20px_rgba(193,60,98,0.3)] hover:scale-[1.02] transition-all flex items-center justify-center gap-2">
                        Send Message
                        <Send className="w-4 h-4" />
                    </button>
                </form>
            </div>
        </section>
    );
};
