import React, { useState } from "react";

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);

    const handleScroll = (e, id) => {
        e.preventDefault();
        const section = document.querySelector(id);
        if (section) {
            section.scrollIntoView({ behavior: "smooth" });
            setIsOpen(false);
        }
    };

    return (
        <header className="fixed w-full top-0 z-50 bg-blue-800/90 backdrop-blur-md shadow-lg text-white transition-all duration-300">
            <div className="container mx-auto px-6 py-3 flex justify-between items-center">

                {/* Left: Logo + Name */}
                <div className="flex items-center space-x-3">
                    <img
                        src="/kautilya_law_institute_logo.png"
                        alt="Kautilya Law Institute Logo"
                        className="w-12 h-12 object-contain"
                    />
                    <span className="text-xl md:text-2xl font-bold text-yellow-400 tracking-wide">
                        Kautilya Law Institute
                    </span>
                </div>

                {/* Desktop Nav */}
                <nav className="hidden md:flex space-x-8 text-sm font-semibold">
                    <a
                        href="#home"
                        onClick={(e) => handleScroll(e, "#home")}
                        className="hover:text-yellow-400 transition-colors duration-300 cursor-pointer"
                    >
                        Home
                    </a>
                    <a
                        href="#courses"
                        onClick={(e) => handleScroll(e, "#courses")}
                        className="hover:text-yellow-400 transition-colors duration-300 cursor-pointer"
                    >
                        Courses
                    </a>
                    <a
                        href="#about"
                        onClick={(e) => handleScroll(e, "#about")}
                        className="hover:text-yellow-400 transition-colors duration-300 cursor-pointer"
                    >
                        About
                    </a>
                    <a
                        href="#contact"
                        onClick={(e) => handleScroll(e, "#contact")}
                        className="hover:text-yellow-400 transition-colors duration-300 cursor-pointer"
                    >
                        Contact
                    </a>
                </nav>

                {/* Desktop CTA */}
                <a
                    href="#enroll"
                    onClick={(e) => handleScroll(e, "#enroll")}
                    className="hidden md:inline-block px-5 py-2 bg-yellow-400 text-blue-900 font-semibold rounded-lg hover:bg-yellow-300 transition-colors duration-300 shadow-md"
                >
                    Enroll Now
                </a>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-yellow-400 focus:outline-none"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? (
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-6 w-6"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M6 18L18 6M6 6l12 12"
                            />
                        </svg>
                    ) : (
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-6 w-6"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M4 6h16M4 12h16M4 18h16"
                            />
                        </svg>
                    )}
                </button>
            </div>

            {/* Mobile Dropdown Menu */}
            {isOpen && (
                <div className="md:hidden bg-blue-900/95 border-t border-yellow-400/20 py-4 space-y-4 text-center">
                    <a
                        href="#home"
                        onClick={(e) => handleScroll(e, "#home")}
                        className="block text-yellow-300 hover:text-yellow-400"
                    >
                        Home
                    </a>
                    <a
                        href="#courses"
                        onClick={(e) => handleScroll(e, "#courses")}
                        className="block text-yellow-300 hover:text-yellow-400"
                    >
                        Courses
                    </a>
                    <a
                        href="#about"
                        onClick={(e) => handleScroll(e, "#about")}
                        className="block text-yellow-300 hover:text-yellow-400"
                    >
                        About
                    </a>
                    <a
                        href="#contact"
                        onClick={(e) => handleScroll(e, "#contact")}
                        className="block text-yellow-300 hover:text-yellow-400"
                    >
                        Contact
                    </a>
                    <a
                        href="#enroll"
                        onClick={(e) => handleScroll(e, "#enroll")}
                        className="inline-block mt-2 px-5 py-2 bg-yellow-400 text-blue-900 font-semibold rounded-lg hover:bg-yellow-300 transition-colors duration-300 shadow-md"
                    >
                        Enroll Now
                    </a>
                </div>
            )}
        </header>
    );
};

export default Header;
