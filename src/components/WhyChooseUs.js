// import React from 'react';

// const WhyChooseUs = () => {
//     const features = [
//         { icon: '✅', text: 'Experienced Mentors: Learn from CUET specialists who understand the latest exam pattern and strategy.' },
//         { icon: '✅', text: 'Comprehensive Coverage: Language, Domain Subjects, and General Test — all under one roof.' },
//         { icon: '✅', text: 'Smart Preparation: Topic-wise practice + daily quizzes + weekly full-length mock tests.' },
//         { icon: '✅', text: 'Performance Tracking: Regular reports & one-on-one feedback to help you improve faster.' },
//         { icon: '✅', text: 'Student-Centric Support: Doubt-solving sessions until you’re 100% confident.' },
//     ];

//     const standOutStats = [
//         { icon: '🏆', text: '90% Student Satisfaction Rate' },
//         { icon: '📘', text: '100+ CUET Selections in Delhi University 2024' },
//         { icon: '🧑‍🏫', text: 'Faculty with 10+ Years of Teaching Experience' },
//         { icon: '📲', text: 'Hybrid Model – Offline + Online Learning' },
//         { icon: '💬', text: 'Lifetime Mentorship & Career Guidance' },
//     ];

//     const usps = [
//         '✨ 10+ Years of Academic Excellence',
//         '✨ 360° CUET Preparation – From Basics to Advance',
//         '✨ Weekly Performance Reports',
//         '✨ Personalized Mentorship',
//         '✨ Affordable Fee Plans',
//         '✨ 24×7 Student Support',
//     ];

//     return (
//         <section className="py-16 bg-gray-50">
//             <div className="container mx-auto px-4 max-w-6xl">
//                 <h2 className="text-3xl md:text-4xl font-bold text-center text-blue-800 mb-3">
//                     Why Choose Kautilya Law Institute for CUET Preparation?
//                 </h2>
//                 <p className="text-center text-lg text-gray-600 mb-12">
//                     We’re not just another coaching institute — we’re your academic partners in success.
//                 </p>

//                 <ul className="grid md:grid-cols-2 gap-6 mb-16">
//                     {features.map((item, index) => (
//                         <li key={index} className="flex items-start p-4 bg-white rounded-lg shadow-md hover:shadow-xl transition duration-300 border-l-4 border-blue-500">
//                             <span className="text-2xl mr-3 mt-1 flex-shrink-0">{item.icon}</span>
//                             <p className="text-gray-700 font-medium">{item.text}</p>
//                         </li>
//                     ))}
//                 </ul>

//                 <div className="p-8 bg-white rounded-xl shadow-lg border-t-4 border-indigo-500">
//                     <h3 className="text-2xl font-bold text-indigo-700 mb-3">Why We Stand Out?</h3>
//                     <p className="text-gray-600 mb-6">Our consistent results speak louder than words.</p>
//                     <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
//                         {standOutStats.map((stat, index) => (
//                             <div key={index} className="text-center p-4 bg-indigo-50 rounded-lg">
//                                 <span className="text-4xl block mb-2">{stat.icon}</span>
//                                 <p className="font-semibold text-gray-800">{stat.text}</p>
//                             </div>
//                         ))}
//                     </div>
//                 </div>

//                 <div className="mt-12">
//                     <h3 className="text-2xl font-bold text-blue-700 mb-4">Our Unique Strengths (USPs)</h3>
//                     <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-lg text-gray-700">
//                         {usps.map((usp, index) => (
//                             <li key={index} className="flex items-center bg-gray-100 p-3 rounded-md shadow-sm border-l-4 border-yellow-500">
//                                 <span className="mr-2 text-xl">{usp.split(' ')[0]}</span>
//                                 {usp.substring(usp.indexOf(' ') + 1)}
//                             </li>
//                         ))}
//                     </ul>
//                 </div>

//                 <p className="final-pitch text-center text-xl mt-12 p-4 bg-yellow-100 text-gray-800 font-semibold rounded-lg border-2 border-yellow-400">
//                     <span className="font-extrabold text-blue-900">Kautilya Law Institute – Rohtak’s Most Trusted CUET Coaching</span>
//                     <br /> When you join Kautilya, you don’t just prepare for CUET — you prepare for life.
//                 </p>
//             </div>
//         </section>
//     );
// };

// export default WhyChooseUs;

import React from 'react';

const WhyChooseUs = () => {
    const features = [
        { icon: '✅', text: 'Experienced Mentors: Learn from CUET specialists who understand the latest exam pattern and strategy.' },
        { icon: '✅', text: 'Comprehensive Coverage: Language, Domain Subjects, and General Test — all under one roof.' },
        { icon: '✅', text: 'Smart Preparation: Topic-wise practice + daily quizzes + weekly full-length mock tests.' },
        { icon: '✅', text: 'Performance Tracking: Regular reports & one-on-one feedback to help you improve faster.' },
        { icon: '✅', text: 'Student-Centric Support: Doubt-solving sessions until you’re 100% confident.' },
    ];

    const standOutStats = [
        { icon: '🏆', text: '90% Student Satisfaction Rate', color: 'text-yellow-500' },
        { icon: '📘', text: '100+ CUET Selections in Delhi University 2024', color: 'text-blue-500' },
        { icon: '🧑‍🏫', text: 'Faculty with 10+ Years of Teaching Experience', color: 'text-green-500' },
        { icon: '📲', text: 'Hybrid Model – Offline + Online Learning', color: 'text-indigo-500' },
        { icon: '💬', text: 'Lifetime Mentorship & Career Guidance', color: 'text-red-500' },
    ];

    const successFormula = [
        '✔️ Daily Concept Classes',
        '✔️ Section-Wise Practice Tests',
        '✔️ Time-Bound Mock Drills',
        '✔️ Doubt Resolution Support',
        '✔️ Personalized Improvement Plans',
    ];

    return (
        <section className="py-16 bg-gray-50" id="features">
            <div className="container mx-auto px-6 max-w-7xl">
                <h2 className="text-3xl md:text-4xl font-bold text-center text-blue-800 mb-3">
                    Why Choose Kautilya Law Institute for CUET Preparation?
                </h2>
                <p className="text-center text-xl text-gray-600 mb-12">
                    We’re not just another coaching institute — we’re your academic partners in success.
                </p>

                {/* Core Features */}
                <ul className="grid md:grid-cols-2 gap-6 mb-16">
                    {features.map((item, index) => (
                        <li key={index} className="flex items-start p-5 bg-white rounded-xl shadow-lg hover:shadow-2xl transition duration-300 border-l-4 border-green-500">
                            <span className="text-2xl mr-3 mt-1 flex-shrink-0 text-green-600 font-bold">✓</span>
                            <p className="text-gray-800 text-lg">{item.text}</p>
                        </li>
                    ))}
                </ul>

                {/* Why We Stand Out Stats Section */}
                <div className="p-8 bg-white rounded-xl shadow-2xl border-t-8 border-indigo-600 mb-16">
                    <h3 className="text-3xl font-bold text-indigo-700 mb-6 text-center">Why We Stand Out?</h3>
                    <p className="text-center text-lg text-gray-600 mb-6">Our consistent results speak louder than words. Kautilya Law Institute has become Rohtak’s leading CUET coaching brand.</p>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
                        {standOutStats.map((stat, index) => (
                            <div key={index} className="text-center p-5 bg-indigo-50 rounded-lg transition duration-300 hover:bg-indigo-100 shadow-md">
                                <span className={`text-4xl block mb-2 ${stat.color}`}>{stat.icon}</span>
                                <p className="font-semibold text-gray-800 text-lg">{stat.text}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Success Formula Section - Moved here from OnlineCoaching for better flow */}
                <div className="p-8 bg-blue-900 rounded-xl shadow-2xl text-center text-white">
                    <h3 className="text-3xl font-bold text-yellow-400 mb-3">How Kautilya Law Institute Helps You Crack CUET</h3>
                    <p className="formula text-2xl font-extrabold mb-5 text-white">
                        Our success formula = <span className="text-green-400">Concepts + Consistency + Confidence</span>
                    </p>
                    <ul className="flex flex-wrap justify-center gap-4 text-lg font-medium">
                        {successFormula.map((item, index) => (
                            <li key={index} className="bg-blue-800 py-2 px-4 rounded-full flex items-center shadow-md">
                                <span className="text-green-400 mr-2">✔️</span> {item.substring(3)}
                            </li>
                        ))}
                    </ul>
                    <p className="note mt-6 italic text-gray-300">Every student receives a custom strategy to maximize their CUET score.</p>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;