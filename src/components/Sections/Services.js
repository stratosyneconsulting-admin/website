import React from 'react';
import { FaCogs, FaRocket, FaChartLine } from 'react-icons/fa';
import Card from '../UI/Card';

const Services = () => {
    const services = [
        {
            title: "Operational Strategy",
            description: "Align your technology with business goals. We optimize workflows to reduce friction and increase output.",
            features: ["Workflow Audit", "Tech Stack Optimization", "Resource Planning"],
            icon: FaCogs
        },
        {
            title: "Digital Transformation",
            description: "Modernize your legacy systems. We migrate, refactor, and rebuild for the cloud-native era.",
            features: ["Cloud Migration", "Legacy Refactoring", "Modern Architecture"],
            icon: FaRocket
        },
        {
            title: "Process Optimization",
            description: "Data-driven improvements. We implement metrics and monitoring to ensure continuous efficiency.",
            features: ["Performance Analytics", "Automated Reporting", "CI/CD Implementation"],
            icon: FaChartLine
        }
    ];

    return (
        <section id="services" className="py-32 bg-slate-50/50">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16">
                    <div>
                        <span className="text-accent uppercase tracking-widest font-semibold text-sm">Our Expertise</span>
                        <h2 className="text-3xl md:text-4xl font-bold mt-4 text-primary">Technical Excellence</h2>
                    </div>
                    <p className="text-slate-500 max-w-md mt-6 md:mt-0 text-right">
                        We don't just write code; we build the engines that drive your business forward.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <Card key={index} className="h-full flex flex-col">
                            <div className="bg-primary/5 w-14 h-14 rounded-sm flex items-center justify-center text-primary mb-6">
                                <service.icon size={24} />
                            </div>
                            <h3 className="text-xl font-bold mb-4 text-primary">{service.title}</h3>
                            <p className="text-slate-500 mb-8 flex-grow">
                                {service.description}
                            </p>
                            <ul className="space-y-3">
                                {service.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-center text-sm text-slate-600">
                                        <span className="w-1.5 h-1.5 bg-accent rounded-full mr-3" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
