import React from 'react';

const Footer = () => {
    return (
        <footer id="contact" className="bg-gray-900 text-white py-16">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-3xl font-bold">Begin Your CUET Journey Today!</h2>
                <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
                    Don’t wait. Your dream university seat is waiting for you. Join the institute that thousands of Haryana students trust.
                </p>
                <div className="mt-8 flex flex-col md:flex-row justify-center items-center gap-4">
                    <a href="tel:+919996732928" className="w-full md:w-auto px-8 py-3 bg-brand-blue rounded-lg font-semibold hover:bg-brand-blue-dark transition-colors">
                        📞 Call Now: +91-9996732928
                    </a>
                    <a href="https://www.kautilyalawinstitute.com" target="_blank" rel="noopener noreferrer" className="w-full md:w-auto px-8 py-3 border border-gray-600 rounded-lg font-semibold hover:bg-gray-700 transition-colors">
                        🌐 Visit Website
                    </a>
                </div>
                <div className="mt-12 border-t border-gray-700 pt-8 text-gray-500">
                    <p>📍 Kautilya Law Institute, Rohtak, Haryana</p>
                    <p className="mt-2 text-sm">&copy; {new Date().getFullYear()} Kautilya Law Institute. All Rights Reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
