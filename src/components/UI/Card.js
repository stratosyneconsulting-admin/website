import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ children, className = '', ...props }) => {
    return (
        <motion.div
            className={`bg-white border border-secondary/20 p-8 rounded-sm hover:border-accent transition-colors duration-300 ${className}`}
            whileHover={{ y: -2 }}
            transition={{ duration: 0.2 }}
            {...props}
        >
            {children}
        </motion.div>
    );
};

export default Card;
