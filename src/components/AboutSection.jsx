import React from 'react';
import { motion } from 'framer-motion';
import { guestHouseData } from '../data/guestHouseData';

const AboutSection = () => {
    return (
        <section id="about" className="py-20 bg-stone-50">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-3xl font-bold text-gray-800 mb-8">About Us</h2>
                    <div className="w-16 h-1 bg-green-600 mx-auto mb-8"></div>

                    <p className="text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto">
                        {guestHouseData.aboutText}
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default AboutSection;
