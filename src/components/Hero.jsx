import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { guestHouseData } from '../data/guestHouseData';

const Hero = () => {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    useEffect(() => {
        if (!guestHouseData.heroImages || guestHouseData.heroImages.length <= 1) return;

        const interval = setInterval(() => {
            setCurrentImageIndex((prevIndex) =>
                (prevIndex + 1) % guestHouseData.heroImages.length
            );
        }, 5000); // Change image every 5 seconds

        return () => clearInterval(interval);
    }, []);

    return (
        <div id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
            {/* Background Images with Crossfade */}
            <div className="absolute inset-0 z-0">
                <AnimatePresence initial={false}>
                    <motion.div
                        key={currentImageIndex}
                        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                        style={{
                            backgroundImage: `url('${guestHouseData.heroImages[currentImageIndex]}')`,
                        }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                    />
                </AnimatePresence>
                {/* Dark overlay for better text readability */}
                <div className="absolute inset-0 bg-black/50 z-10 transition-opacity duration-1000"></div>
            </div>

            <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 drop-shadow-lg"
                >
                    {guestHouseData.fullName}
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-lg md:text-xl text-gray-100 mb-10 drop-shadow-md"
                >
                    {guestHouseData.subtitle}
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="flex flex-col sm:flex-row gap-4 justify-center"
                >
                    <a
                        href="#rooms"
                        className="px-8 py-3 bg-green-700 text-white font-medium rounded shadow hover:bg-green-800 transition-colors"
                    >
                        View Rooms
                    </a>
                    <a
                        href="#contact"
                        className="px-8 py-3 bg-white text-green-800 font-medium rounded shadow hover:bg-gray-100 transition-colors"
                    >
                        Contact Us
                    </a>
                </motion.div>
            </div>
        </div>
    );
};

export default Hero;
