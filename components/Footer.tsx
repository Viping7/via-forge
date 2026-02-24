import React from 'react';
import { Github } from 'lucide-react';

export const Footer = () => {
    return (
        <footer className="border-t border-white/5 py-12">
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="flex flex-col items-center md:items-start gap-4">
                    <div className="font-bold text-xl tracking-tighter">via<span className="text-accent"> studios</span></div>
                    <p className="text-xs text-muted font-mono tracking-widest uppercase">Built with care for developers.</p>
                </div>

                <div className="flex gap-8 text-sm text-muted">
                    <a href="#full-stack" className="hover:text-white transition-colors">Services</a>
                    <a href="#about" className="hover:text-white transition-colors">About</a>
                    <a href="#contact" className="hover:text-white transition-colors">Contact</a>
                    <a href="https://github.com" target="_blank" className="hover:text-white transition-colors flex items-center gap-2">
                        <Github className="w-4 h-4" />
                        GitHub
                    </a>
                </div>

                <div className="text-[10px] text-zinc-600 font-mono">
                    &copy; {new Date().getFullYear()} VIA ENGINEERING STUDIO
                </div>
            </div>
        </footer>
    );
};
