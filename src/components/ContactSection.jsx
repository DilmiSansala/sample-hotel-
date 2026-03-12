import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiCheckCircle } from 'react-icons/fi';
import { guestHouseData } from '../data/guestHouseData';

const ContactSection = () => {
    const [formStatus, setFormStatus] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        setFormStatus('success');
        setTimeout(() => {
            setFormStatus(null);
            e.target.reset();
        }, 4000);
    };

    return (
        <section id="contact" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-gray-800 mb-4">Contact Us</h2>
                    <div className="w-16 h-1 bg-green-600 mx-auto"></div>
                </div>

                <div className="flex flex-col lg:flex-row gap-12 max-w-5xl mx-auto">
                    {/* Contact Details */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="lg:w-1/3 space-y-8"
                    >
                        <h3 className="text-2xl font-semibold text-gray-800 mb-4">Get In Touch</h3>
                        <p className="text-gray-600 mb-8">
                            We look forward to welcoming you to {guestHouseData.businessName}. Please contact us for inquiries and reservations.
                        </p>

                        <div className="flex items-center">
                            <div className="flex items-center justify-center w-12 h-12 bg-green-50 rounded-full text-green-600 text-xl mr-4 flex-shrink-0">
                                <FiMapPin />
                            </div>
                            <div>
                                <span className="block text-sm font-medium text-gray-500">Address</span>
                                <span className="text-gray-800">{guestHouseData.contact.address}</span>
                            </div>
                        </div>

                        <div className="flex items-center">
                            <div className="flex items-center justify-center w-12 h-12 bg-green-50 rounded-full text-green-600 text-xl mr-4 flex-shrink-0">
                                <FiPhone />
                            </div>
                            <div>
                                <span className="block text-sm font-medium text-gray-500">Call Us</span>
                                <a href={`tel:${guestHouseData.contact.phone}`} className="text-gray-800 hover:text-green-600 transition-colors">
                                    {guestHouseData.contact.phone}
                                </a>
                            </div>
                        </div>

                        <div className="flex items-center">
                            <div className="flex items-center justify-center w-12 h-12 bg-green-50 rounded-full text-green-600 text-xl mr-4 flex-shrink-0">
                                <FiMail />
                            </div>
                            <div>
                                <span className="block text-sm font-medium text-gray-500">Email</span>
                                <a href={`mailto:${guestHouseData.contact.email}`} className="text-gray-800 hover:text-green-600 transition-colors break-all">
                                    {guestHouseData.contact.email}
                                </a>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="lg:w-2/3 bg-stone-50 p-8 rounded-lg shadow-sm"
                    >
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
                                    <input type="text" id="name" required className="w-full px-4 py-2 border border-gray-300 rounded focus:ring-green-500 focus:border-green-500 outline-none transition-colors" placeholder="John Doe" />
                                </div>
                                <div>
                                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Your Phone</label>
                                    <input type="tel" id="phone" required className="w-full px-4 py-2 border border-gray-300 rounded focus:ring-green-500 focus:border-green-500 outline-none transition-colors" placeholder="+94 77 123 4567" />
                                </div>
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Your Email</label>
                                <input type="email" id="email" required className="w-full px-4 py-2 border border-gray-300 rounded focus:ring-green-500 focus:border-green-500 outline-none transition-colors" placeholder="john@example.com" />
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                                <textarea id="message" rows="4" required className="w-full px-4 py-2 border border-gray-300 rounded focus:ring-green-500 focus:border-green-500 outline-none transition-colors resize-none" placeholder="I would like to inquire about..."></textarea>
                            </div>
                            <button
                                type="submit"
                                className="w-full px-6 py-3 bg-green-700 text-white font-medium rounded hover:bg-green-800 transition-colors flex justify-center items-center"
                            >
                                Send Message
                            </button>

                            {formStatus === 'success' && (
                                <div className="flex items-center text-green-700 bg-green-50 p-3 rounded text-sm">
                                    <FiCheckCircle className="mr-2 text-lg" />
                                    Your message has been sent successfully. We will contact you soon!
                                </div>
                            )}
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;
