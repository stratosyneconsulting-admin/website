import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const GuidingLine = ({ className = '' }) => {
    const { scrollYProgress } = useScroll();

    // Transform scroll progress to color
    const color = useTransform(
        scrollYProgress,
        [0, 0.2, 0.8, 1],
        ['#E2E8F0', '#E2E8F0', '#0EA5E9', '#0EA5E9']
    );

    return (
        <motion.div
            className={`w-px absolute left-8 md:left-1/2 top-0 bottom-0 bg-slate-200 origin-top transform -translate-x-1/2 hidden md:block ${className}`}
            style={{ backgroundColor: color }}
        />
    );
};

export default GuidingLine;
