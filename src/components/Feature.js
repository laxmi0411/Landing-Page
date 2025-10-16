import React from 'react';

// Example icon (you can use an SVG library like `react-icons`)
const FeatureIcon = () => (
    <svg className="w-12 h-12 text-brand-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v11.494m-9-5.747h18"></path></svg>
);


const features = [
    { title: 'Daily Concept Classes', description: 'Building a strong foundation with expert-led daily classes.' },
    { title: 'Section-Wise Practice', description: 'Targeted tests to master each part of the CUET syllabus.' },
    { title: 'Time-Bound Mock Drills', description: 'Simulate exam conditions to improve speed and accuracy.' },
    { title: 'Doubt Resolution Support', description: 'Get one-on-one help until every concept is clear.' },
    { title: 'Personalized Plans', description: 'Custom strategies designed to maximize your score.' },
    { title: 'Online + Offline Options', description: 'Flexible learning models that fit your schedule.' },
];

const Features = () => {
    return (
        <section id="features" className="py-20 bg-gray-50">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <span className="text-brand-orange bg-orange-100 px-3 py-1 rounded-full text-sm font-semibold">OUR STRENGTHS</span>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-4">
                        How Kautilya Law Institute Helps You Crack CUET
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div key={index} className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 text-center">
                            <div className="flex justify-center mb-4">
                                <FeatureIcon />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                            <p className="text-gray-600">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;

