import React from 'react';

const stats = [
    { value: '90%', label: 'Student Satisfaction' },
    { value: '100+', label: 'DU Selections in 2024' },
    { value: '10+ Years', label: 'Faculty Experience' },
    { value: 'Hybrid', label: 'Offline + Online Model' },
];

const Results = () => {
    return (
        <section className="bg-blue-600 text-white py-12">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-3xl font-bold mb-8">Why We Stand Out?</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <div key={index}>
                            <p className="text-4xl font-extrabold">{stat.value}</p>
                            <p className="text-blue-200 mt-2">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Results;
