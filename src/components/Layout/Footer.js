import React from 'react';
import { FaLinkedin, FaTwitter, FaGithub } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="bg-primary text-white py-20 mt-20">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                    <div className="col-span-1 md:col-span-2">
                        <h3 className="text-2xl font-bold mb-4">STRATOSYNE</h3>
                        <p className="text-slate-400 max-w-md">
                            Transforming strategic chaos into engineered execution. We help forward-thinking companies build scalable, resilient, and high-performance digital solutions.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-slate-400">Contact</h4>
                        <div className="space-y-4">
                            <a href="mailto:stratosyneconsulting@gmail.com" className="block hover:text-accent transition-colors">
                                stratosyneconsulting@gmail.com
                            </a>
                            <p className="text-slate-400">
                                123 Innovation Drive<br />
                                Tech Valley, CA 94043
                            </p>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-slate-400">Social</h4>
                        <div className="flex space-x-6">
                            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-2xl text-slate-400 hover:text-white transition-colors" aria-label="LinkedIn">
                                <FaLinkedin />
                            </a>
                            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-2xl text-slate-400 hover:text-white transition-colors" aria-label="Twitter">
                                <FaTwitter />
                            </a>
                            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-2xl text-slate-400 hover:text-white transition-colors" aria-label="GitHub">
                                <FaGithub />
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            <div className="border-t border-slate-800 mt-16 pt-8 text-center text-slate-500 text-sm">
                &copy; {new Date().getFullYear()} Stratosyne Consulting. All rights reserved.
            </div>
        </div>
        </footer >
    );
};

export default Footer;
