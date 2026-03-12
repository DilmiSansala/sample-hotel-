import React from 'react';
import { motion } from 'framer-motion';
import { FiCheck } from 'react-icons/fi';
import { guestHouseData } from '../data/guestHouseData';

const ServicesSection = () => {
    return (
        <section id="services" className="py-20 bg-stone-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Services</h2>
                    <div className="w-16 h-1 bg-green-600 mx-auto mb-6"></div>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Enjoy comfortable accommodation and simple dining in a homelike environment.
                    </p>
                </div>

                <div className="flex flex-col md:flex-row justify-center gap-12 max-w-5xl mx-auto">
                    {guestHouseData.services.map((serviceGroup, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: index === 0 ? -30 : 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="flex-1 bg-white p-8 rounded-lg shadow-sm"
                        >
                            <h3 className="text-2xl font-semibold text-gray-800 mb-6 border-b pb-4">
                                {serviceGroup.title}
                            </h3>
                            <ul className="space-y-4">
                                {serviceGroup.items.map((item, i) => (
                                    <li key={i} className="flex items-start">
                                        <span className="flex-shrink-0 mt-1 flex items-center justify-center w-6 h-6 rounded-full bg-green-100 text-green-700">
                                            <FiCheck size={14} />
                                        </span>
                                        <span className="ml-3 text-gray-700">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServicesSection;
