import React from 'react';

const Hero = () => {
    return (
        // Section with a subtle gradient background: Trust/Professionalism
        <header className="bg-gradient-to-r from-blue-700 to-indigo-800 py-20 lg:py-24 text-white">
            <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 lg:gap-16 items-center max-w-7xl">

                {/* Left Column: Headline and Text */}
                <div className="text-center md:text-left">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight drop-shadow-lg">
                        CUET Coaching in Rohtak – Your Gateway to Top Central Universities
                    </h1>
                    <p className="mt-6 text-lg md:text-xl max-w-xl mx-auto md:mx-0 font-medium text-yellow-300">
                        Dreaming of getting into Delhi University, BHU, JNU, or Hyderabad University?
                    </p>
                    <p className="mt-4 text-gray-200 text-lg">
                        Your journey starts here — at **Kautilya Law Institute**, Rohtak’s most trusted name for CUET UG Coaching.
                    </p>

                    <div className="mt-10">
                        {/* High-visibility primary CTA (Yellow) */}
                        <a
                            href="tel:+919996732928"
                            className="inline-block px-8 py-4 bg-yellow-400 text-blue-800 font-extrabold rounded-lg text-xl shadow-2xl transform hover:scale-105 transition-transform duration-300"
                        >
                            📞 Book Your FREE Demo Class Now!
                        </a>
                    </div>
                </div>

                {/* Right Column: High-Contrast Enquiry Form */}
                <div className="bg-white/15 backdrop-blur-sm rounded-2xl shadow-2xl p-8 md:p-10 text-white max-w-md mx-auto w-full border-2 border-yellow-400">
                    <h3 className="text-3xl font-bold text-center mb-6 text-yellow-300">
                        Enquire Now & Secure Your Seat
                    </h3>
                    <form className="space-y-6">
                        {/* Input fields enhanced for dark background visibility */}
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium mb-1">Name</label>
                            <input
                                id="name"
                                type="text"
                                placeholder="Enter your name"
                                className="w-full bg-white/20 border border-white/40 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition placeholder-white/80 text-white"
                            />
                        </div>
                        <div>
                            <label htmlFor="contact" className="block text-sm font-medium mb-1">Contact Number</label>
                            <input
                                id="contact"
                                type="text"
                                placeholder="Enter your contact number"
                                className="w-full bg-white/20 border border-white/40 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition placeholder-white/80 text-white"
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-yellow-400 text-blue-800 font-extrabold py-3 rounded-lg hover:bg-yellow-300 transition duration-300 shadow-xl text-lg uppercase"
                        >
                            Get Free Counselling
                        </button>
                    </form>
                </div>

            </div>
        </header>
    );
};

export default Hero;