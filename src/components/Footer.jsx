import React from 'react';
import { FiFacebook, FiInstagram, FiArrowUp } from 'react-icons/fi';
import { guestHouseData } from '../data/guestHouseData';

const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="bg-gray-900 text-gray-300 py-12 border-t-4 border-green-700">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">

                    <div className="flex flex-col items-center md:items-start justify-center">
                        <h2 className="text-2xl font-bold text-white mb-2 tracking-wider">{guestHouseData.businessName}</h2>
                        <p className="text-sm text-gray-400 mb-4 text-center md:text-left max-w-sm">
                            {guestHouseData.subtitle}
                        </p>
                        <div className="flex space-x-4">
                            <a href={guestHouseData.socials.facebook} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors p-2 rounded-full border border-gray-700 hover:border-white">
                                <FiFacebook size={20} />
                            </a>
                            <a href={guestHouseData.socials.instagram} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors p-2 rounded-full border border-gray-700 hover:border-white">
                                <FiInstagram size={20} />
                            </a>
                        </div>
                    </div>

                    <div className="space-y-4 md:pl-10">
                        <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><a href="#about" className="hover:text-green-400 transition-colors">About</a></li>
                            <li><a href="#rooms" className="hover:text-green-400 transition-colors">Rooms & Stay</a></li>
                            <li><a href="#services" className="hover:text-green-400 transition-colors">Services</a></li>
                            <li><a href="#gallery" className="hover:text-green-400 transition-colors">Gallery</a></li>
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-white mb-4">Contact</h3>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li>{guestHouseData.contact.address}</li>
                            <li>{guestHouseData.contact.phone}</li>
                            <li>{guestHouseData.contact.email}</li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
                    <p>&copy; {new Date().getFullYear()} {guestHouseData.businessName}. All rights reserved.</p>

                    <button
                        onClick={scrollToTop}
                        className="mt-4 md:mt-0 flex items-center text-gray-400 hover:text-white transition-colors"
                    >
                        <span>Back to top</span>
                        <FiArrowUp className="ml-2" />
                    </button>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
