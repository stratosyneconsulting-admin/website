import React, { useState, useEffect } from 'react';
import Button from '../UI/Button';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass py-4 shadow-sm' : 'bg-transparent py-6'}`}>
            <div className="container mx-auto px-6 flex justify-between items-center">
                <div className="font-sans font-bold text-2xl text-primary tracking-tight">
                    STRATOSYNE
                </div>

                <div className="hidden md:flex items-center space-x-8">
                    {['Expertise', 'Process', 'About', 'Insights'].map((item) => (
                        <button
                            key={item}
                            onClick={() => scrollToSection(item.toLowerCase())}
                            className="text-sm uppercase tracking-widest text-primary hover:text-accent transition-colors font-medium"
                        >
                            {item}
                        </button>
                    ))}
                    <Button onClick={() => scrollToSection('contact')}>
                        Book Consultation
                    </Button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
