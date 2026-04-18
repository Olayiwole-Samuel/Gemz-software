import React from "react";

export default function Footer() {
    return (
        <footer className="bg-white border-t border-gray-100 pt-20 pb-12">

            <div className="max-w-7xl mx-auto px-6 md:px-10">

                <div className="grid md:grid-cols-12 gap-12">

                    {/* Brand Column */}
                    <div className="md:col-span-5">
                        <div className="flex items-center gap-3">
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br flex items-center justify-center text-white ">
                                <img
                                    src="src/assets/download.png"
                                    alt="Gemz Logo"
                                    className="h-18 w-auto object-contain"
                                />
                            </div>
                            <div>
                                <h1
                                    className="text-6xl font-bold text-black"
                                    style={{ fontFamily: "'ChangaOne', sans-serif" }}
                                >
                                    Gemz
                                </h1>
                                <p className="text-xs font-mono tracking-[3px] text-teal-600">SOFTWARE INNOVATIVE</p>
                            </div>
                        </div>

                        <p className="mt-6 text-gray-600 leading-relaxed max-w-md">
                            Building tomorrow's enterprise software today with precision, innovation,
                            and uncompromising quality.
                        </p>

                        {/* Social Links */}
                        <div className="flex gap-6 mt-10">
                            <a href="#" className="text-gray-500 hover:text-teal-600 transition-colors">LinkedIn</a>
                            <a href="#" className="text-gray-500 hover:text-teal-600 transition-colors">Twitter</a>
                            <a href="#" className="text-gray-500 hover:text-teal-600 transition-colors">GitHub</a>
                        </div>
                    </div>

                    {/* Services */}
                    <div className="md:col-span-2">
                        <h4 className="font-semibold text-gray-900 mb-6 tracking-wide">Services</h4>
                        <ul className="space-y-4 text-sm text-gray-600">
                            <li className="hover:text-teal-600 transition-colors cursor-pointer">Custom Development</li>
                            <li className="hover:text-teal-600 transition-colors cursor-pointer">Security & Compliance</li>
                            <li className="hover:text-teal-600 transition-colors cursor-pointer">Performance Optimization</li>
                            <li className="hover:text-teal-600 transition-colors cursor-pointer">Full-Stack Solutions</li>
                        </ul>
                    </div>

                    {/* Company */}
                    <div className="md:col-span-2">
                        <h4 className="font-semibold text-gray-900 mb-6 tracking-wide">Company</h4>
                        <ul className="space-y-4 text-sm text-gray-600">
                            <li className="hover:text-teal-600 transition-colors cursor-pointer">About Us</li>
                            <li className="hover:text-teal-600 transition-colors cursor-pointer">Our Process</li>
                            <li className="hover:text-teal-600 transition-colors cursor-pointer">Case Studies</li>
                            <li className="hover:text-teal-600 transition-colors cursor-pointer">Careers</li>
                        </ul>
                    </div>

                    {/* Contact & Legal */}
                    <div className="md:col-span-3">
                        <h4 className="font-semibold text-gray-900 mb-6 tracking-wide">Get In Touch</h4>

                        <div className="space-y-2 text-sm text-gray-600">
                            <p>hello@gemz.software</p>
                            <p>+234 803 000 0000</p>
                            <p>Lagos, Nigeria</p>
                        </div>

                        <div className="mt-10">
                            <h4 className="font-semibold text-gray-900 mb-4 tracking-wide">Legal</h4>
                            <ul className="space-y-3 text-sm text-gray-600">
                                <li className="hover:text-teal-600 transition-colors cursor-pointer">Privacy Policy</li>
                                <li className="hover:text-teal-600 transition-colors cursor-pointer">Terms of Service</li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-20 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
                    <p>© 2026 Gemz Software Inc. All rights reserved.</p>

                    <div className="flex gap-8 mt-4 md:mt-0">
                        <span className="hover:text-teal-600 transition-colors cursor-pointer">Privacy</span>
                        <span className="hover:text-teal-600 transition-colors cursor-pointer">Legal</span>
                        <span className="hover:text-teal-600 transition-colors cursor-pointer">Cookies</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}