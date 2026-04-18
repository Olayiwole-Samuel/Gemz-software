import React, { useState, useEffect } from 'react';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // If scrolled more than 50px, set state to true
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed top-0 w-full z-50 transition-all flex p-9 items-center justify-between duration-300 ${
            scrolled
                ? 'bg-black/80 backdrop-blur-md py-4 shadow-md text-black'
                : 'bg-transparent py-6 text-black'
        }`}>
            <div className="flex items-center gap-3">
                {/* Logo Image */}
                <img
                    src="src/assets/download.png"
                    alt="Gemz Logo"
                    className="h-16 w-auto object-contain"
                />

                {/* Text */}
                <div className="flex flex-col leading-tight">
                    <h1 className="text-2xl font-bold text-white">
                        Gemz
                    </h1>

                    <p className="text-[10px] tracking-[0.35em] text-white font-medium">
                        SOFTWARE INNOVATIVE
                    </p>
                </div>
            </div>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center space-x-8 text-sm text-zinc-300">
                <a href="#" className="hover:text-white transition">Home</a>
                <a href="#service" className="hover:text-white transition">Services</a>
                <a href="#contact-us" className="hover:text-white transition">Contact</a>
            </div>

            {/* CTA */}
            <div className="hidden md:block">
                <button className="px-5 py-2 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 text-black text-sm font-medium hover:opacity-90 transition">
                    <a href="#contact-us" className="hover:text-white transition">Get Started</a>
                </button>
            </div>
        </nav>
    );
};

export default Navbar;