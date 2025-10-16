import React from 'react';

const About = () => {
    return (
        <section className="py-16 bg-white">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-3xl font-bold text-gray-800 mb-4">
                    Best CUET Coaching in Rohtak – Turning Your Career Dreams into Reality
                </h2>
                <p className="text-gray-600 max-w-4xl mx-auto mb-8">
                    At Kautilya Law Institute, we believe that every student deserves a fair chance to study at a dream university. Our CUET coaching program is designed with clarity, consistency, and confidence-building in mind.
                </p>
                <div className="flex flex-col md:flex-row justify-center items-center gap-8">
                    <div className="bg-blue-100 p-6 rounded-lg shadow-md text-left">
                        <p className="text-2xl font-bold text-blue-800">🎯 Goal</p>
                        <p className="text-gray-700 mt-2">Transform your preparation into admission success!</p>
                    </div>
                    <div className="bg-green-100 p-6 rounded-lg shadow-md text-left">
                        <p className="text-2xl font-bold text-green-800">📈 Result</p>
                        <p className="text-gray-700 mt-2">1000+ students placed in top CUET universities since 2022.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
// import React from 'react';

// const About = () => {
//     return (
//         <section className="py-16 bg-white" id="about">
//             <div className="container mx-auto px-6 max-w-7xl">
//                 <h2 className="text-3xl md:text-4xl font-bold text-center text-indigo-700 mb-4">
//                     Best CUET Coaching in Rohtak – Turning Your Career Dreams into Reality
//                 </h2>

//                 <div className="text-center text-xl text-gray-700 max-w-4xl mx-auto mb-10">
//                     <p className="mb-4">
//                         At **Kautilya Law Institute**, we believe that every student deserves a fair chance to study at a dream university.
//                     </p>
//                     <p>
//                         Our CUET coaching program is designed with **clarity, consistency, and confidence-building** in mind — ensuring that every aspirant masters the concepts, not just memorizes them.
//                     </p>
//                 </div>

//                 {/* Goals and Results Block (High Contrast) */}
//                 <div className="grid sm:grid-cols-2 gap-8 p-8 bg-blue-50 rounded-xl shadow-lg border-l-8 border-yellow-500 max-w-4xl mx-auto">
//                     <div className="flex flex-col items-center p-4 bg-white rounded-lg shadow-md">
//                         <span className="text-4xl mb-2 text-red-500">🎯</span>
//                         <h3 className="text-xl font-bold text-gray-800">Goal:</h3>
//                         <p className="text-lg text-center text-gray-600">Transform your preparation into admission success!</p>
//                     </div>
//                     <div className="flex flex-col items-center p-4 bg-white rounded-lg shadow-md">
//                         <span className="text-4xl mb-2 text-green-500">📈</span>
//                         <h3 className="text-xl font-bold text-gray-800">Result:</h3>
//                         <p className="text-lg text-center text-gray-600">1000+ students placed in top CUET universities since 2022.</p>
//                     </div>
//                 </div>

//                 {/* Final Pitch */}
//                 <div className="text-center mt-12 p-6 bg-indigo-100 rounded-lg border-2 border-indigo-300">
//                     <h3 className="text-2xl font-bold text-blue-900 mb-2">Kautilya Law Institute – Rohtak’s Most Trusted CUET Coaching</h3>
//                     <p className="text-lg text-gray-700">
//                         When you join Kautilya, you don’t just prepare for CUET — **you prepare for life**.
//                     </p>
//                     <p className="text-md mt-2 text-gray-600 italic">
//                         Our classroom and online programs combine conceptual clarity, practical mock tests, and motivational mentorship to ensure success.
//                     </p>
//                 </div>

//             </div>
//         </section>
//     );
// };

// export default About;