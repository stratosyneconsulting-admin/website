import React from 'react';
import { motion } from 'framer-motion';
import Button from '../UI/Button';

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
            <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                {/* Left Column: Text */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="z-10"
                >
                    <div className="flex items-center mb-6 space-x-4">
                        <div className="h-px w-12 bg-accent"></div>
                        <span className="text-accent uppercase tracking-widest font-semibold text-sm">Engineered Clarity</span>
                    </div>

                    <h1 className="text-5xl lg:text-7xl font-bold mb-8 leading-tight text-primary">
                        Complexity, <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Solved.</span>
                    </h1>

                    <p className="text-xl text-slate-500 mb-10 max-w-lg leading-relaxed">
                        Stratosyne transforms strategic chaos into engineered execution.
                        We build the systems that power your future.
                    </p>

                    <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                        <Button onClick={() => document.getElementById('services').scrollIntoView({ behavior: 'smooth' })}>
                            Explore Our Approach
                        </Button>
                        <Button variant="secondary" onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>
                            Contact Us
                        </Button>
                    </div>
                </motion.div>

                {/* Right Column: Visual */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="relative h-[600px] flex items-center justify-center lg:justify-end"
                >
                    {/* Abstract geometric visual representing "Order from Chaos" */}
                    <div className="relative w-full h-full max-w-lg">
                        <svg viewBox="0 0 400 400" className="w-full h-full text-accent/20">
                            <defs>
                                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
                                </pattern>
                            </defs>
                            <rect width="100%" height="100%" fill="url(#grid)" />

                            {/* Animated geometric nodes */}
                            <motion.g
                                animate={{ rotate: 360 }}
                                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                                style={{ originX: "200px", originY: "200px" }}
                            >
                                <circle cx="200" cy="200" r="100" stroke="#0F172A" strokeWidth="1" fill="none" opacity="0.3" />
                                <circle cx="200" cy="200" r="150" stroke="#0ea5e9" strokeWidth="1" fill="none" />
                                <path d="M200 50 L330 275 L70 275 Z" stroke="#0ea5e9" strokeWidth="2" fill="none" opacity="0.5" />
                            </motion.g>

                            <circle cx="200" cy="200" r="10" fill="#0F172A" />
                        </svg>

                        {/* Floating cards interaction simulation */}
                        <motion.div
                            className="absolute top-1/4 right-0 bg-white p-6 shadow-xl border border-slate-100 rounded-sm w-48 z-20"
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                        >
                            <div className="h-2 w-12 bg-accent/50 mb-2 rounded-full"></div>
                            <div className="h-2 w-24 bg-slate-200 mb-4 rounded-full"></div>
                            <div className="h-16 w-full bg-slate-50 rounded-sm border border-slate-100"></div>
                        </motion.div>

                        <motion.div
                            className="absolute bottom-1/4 left-10 bg-white p-6 shadow-xl border border-slate-100 rounded-sm w-48 z-10"
                            animate={{ y: [0, 15, 0] }}
                            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                        >
                            <div className="flex items-center space-x-3 mb-3">
                                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-xs">98%</div>
                                <div className="text-xs font-bold text-slate-600">Efficiency</div>
                            </div>
                            <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                                <div className="bg-accent h-full w-[98%]"></div>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>

            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50/50 -z-10 skew-x-12 transform origin-top-right translate-x-32" />
        </section>
    );
};

export default Hero;
