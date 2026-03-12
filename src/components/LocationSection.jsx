import React from 'react';
import { motion } from 'framer-motion';
import { FiMapPin, FiPhone, FiInfo } from 'react-icons/fi';
import { guestHouseData } from '../data/guestHouseData';

const LocationSection = () => {
    return (
        <section id="location" className="py-20 bg-stone-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-gray-800 mb-4">Find Us</h2>
                    <div className="w-16 h-1 bg-green-600 mx-auto"></div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white rounded-lg shadow-sm border overflow-hidden">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="p-8 md:p-12 self-center text-center lg:text-left"
                    >
                        <h3 className="text-2xl font-semibold text-gray-800 mb-6">Location Details</h3>

                        <div className="space-y-6">
                            <div className="flex items-start">
                                <div className="flex-shrink-0 mt-1 mr-4">
                                    <FiMapPin className="text-green-600 text-xl" />
                                </div>
                                <div>
                                    <h4 className="font-medium text-gray-900">Address</h4>
                                    <p className="text-gray-600 mt-1">{guestHouseData.contact.address}</p>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <div className="flex-shrink-0 mt-1 mr-4">
                                    <FiPhone className="text-green-600 text-xl" />
                                </div>
                                <div>
                                    <h4 className="font-medium text-gray-900">Phone</h4>
                                    <p className="text-gray-600 mt-1">{guestHouseData.contact.phone}</p>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <div className="flex-shrink-0 mt-1 mr-4">
                                    <FiInfo className="text-green-600 text-xl" />
                                </div>
                                <div>
                                    <h4 className="font-medium text-gray-900">Getting Here</h4>
                                    <p className="text-gray-600 mt-1">Located in the heart of the city with easy access to main roads and local transport.</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 flex justify-center lg:justify-start">
                            <a
                                href={`https://www.google.com/maps/dir//NIPPON+Inn+Guest+House+and+Restaurant,+466,+Artigala+Road+Meegoda,+Homagama+10504/@6.9133072,79.9745111,15z/data=!3m1!4b1!4m8!4m7!1m0!1m5!1m1!1s0x3ae25373440eaa4f:0xedcbb9306cdfd70d!2m2!1d80.0524943!2d6.8499369?hl=en-LK&entry=ttu&g_ep=EgoyMDI2MDMwOS4wIKXMDSoASAFQAw%3D%3D`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block px-6 py-3 bg-green-700 text-white font-medium rounded hover:bg-green-800 transition-colors"
                            >
                                Get Directions
                            </a>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="h-96 lg:h-auto"
                    >
                        <iframe
                            src={guestHouseData.contact.mapIframe}
                            width="100%"
                            height="100%"
                            style={{ border: 0, minHeight: '400px' }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Location Map"
                            className="grayscale-[30%] hover:grayscale-0 transition-all duration-500"
                        ></iframe>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default LocationSection;
