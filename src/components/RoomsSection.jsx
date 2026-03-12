import React from 'react';
import { motion } from 'framer-motion';
import { FiCheckCircle } from 'react-icons/fi';
import { guestHouseData } from '../data/guestHouseData';

const RoomsSection = () => {
    return (
        <section id="rooms" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-gray-800 mb-4">Stay With Us</h2>
                    <div className="w-16 h-1 bg-green-600 mx-auto"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
                    {guestHouseData.rooms.map((room, index) => (
                        <motion.div
                            key={room.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
                        >
                            <div className="h-64 overflow-hidden">
                                <img
                                    src={room.image}
                                    alt={room.title}
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <div className="p-6">
                                <h3 className="text-2xl font-semibold text-gray-800 mb-3">{room.title}</h3>
                                <p className="text-gray-600 mb-6">{room.description}</p>
                                <div className="grid grid-cols-2 gap-3">
                                    {room.features.map((feature, i) => (
                                        <div key={i} className="flex items-center text-sm text-gray-700">
                                            <FiCheckCircle className="text-green-600 mr-2 flex-shrink-0" />
                                            <span>{feature}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-8">
                                    <a
                                        href="#contact"
                                        className="inline-block px-6 py-2 border border-green-600 text-green-700 font-medium rounded hover:bg-green-50 transition-colors"
                                    >
                                        Inquire Now
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default RoomsSection;
