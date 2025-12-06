import React from 'react';
import { FaMicroscope, FaDraftingCompass, FaClipboardCheck } from 'react-icons/fa';
import { motion } from 'framer-motion';

const ProcessStep = ({ icon: Icon, title, description, index }) => (
    <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.2 }}
        className="relative pl-12 md:pl-24 py-12 group"
    >
        {/* Connector dot */}
        <span className="absolute left-[31px] md:left-1/2 md:-ml-[5px] top-16 w-[10px] h-[10px] rounded-full bg-white border-2 border-slate-300 group-hover:border-accent group-hover:scale-125 transition-all duration-300 z-10" />

        <div className={`md:flex items-center justify-between ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
            <div className="hidden md:block w-5/12" /> {/* Spacer */}

            <div className="md:w-5/12">
                <div className="flex items-center space-x-4 mb-4">
                    <div className="p-3 bg-white border border-slate-100 shadow-sm rounded-sm text-accent">
                        <Icon size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-primary">{title}</h3>
                </div>
                <p className="text-slate-500 leading-relaxed">
                    {description}
                </p>
            </div>
        </div>
    </motion.div>
);

const Process = () => {
    const steps = [
        {
            title: "Assess",
            description: "We dive deep into your existing infrastructure and workflows. Like a microscope, we identify invisible bottlenecks, technical debt, and inefficiencies that are slowing you down.",
            icon: FaMicroscope
        },
        {
            title: "Architect",
            description: "We design a comprehensive blueprint. This isn't just about fixing bugs; it's about structural engineering for scalability, security, and future growth.",
            icon: FaDraftingCompass
        },
        {
            title: "Execute",
            description: "Precision implementation. We deploy solutions with zero downtime, robust testing, and clean code, ensuring your system runs like a well-oiled machine.",
            icon: FaClipboardCheck
        }
    ];

    return (
        <section id="process" className="py-32 relative">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-24"
                >
                    <span className="text-accent uppercase tracking-widest font-semibold text-sm">The Process</span>
                    <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-6 text-primary">From Chaos to Clarity</h2>
                    <p className="text-slate-500 max-w-2xl mx-auto">
                        Our proven methodology ensures consistent, high-quality results for every engagement.
                    </p>
                </motion.div>

                <div className="relative">
                    {/* Mobile Line is handled by GuidingLine component globally, but we add a local one for visual continuity context if needed, 
               but the requirement said "Guiding Line" runs down. 
               The global GuidingLine component is absolute positioned in App.js usually or fixed. 
               Let's rely on the global guiding line visually aligning with the center here on md+ screens.
               For mobile, we might want a local line.
           */}
                    <div className="absolute left-8 top-0 bottom-0 w-px bg-slate-200 md:hidden"></div>

                    <div className="relative z-10">
                        {steps.map((step, index) => (
                            <ProcessStep key={index} {...step} index={index} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Process;
