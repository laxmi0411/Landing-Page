import React from 'react';

const HowToStart = () => {
    const steps = [
        "Visit our center or fill out the online enquiry form.",
        "Attend a Free Demo Class to experience our teaching style.",
        "Choose your preferred Batch Type (Regular / Weekend / Online).",
        "Enroll and start preparing with India’s best CUET faculty.",
    ];

    const tips = [
        "💡 Start Early — Build a daily routine around revision and test practice.",
        "💡 Focus on Accuracy — CUET rewards precision more than speed.",
        "💡 Attempt Mock Tests — Simulate exam conditions regularly.",
        "💡 Revise NCERTs — They form the base for every domain subject.",
        "💡 Stay Positive — Confidence is your biggest asset.",
    ];

    const books = [
        { title: 'NCERTs (Class 11 & 12)', detail: 'Concept clarity foundation' },
        { title: 'Arihant & Pearson CUET Guides', detail: 'Exam-level practice' },
        { title: 'Oswaal CUET Question Bank', detail: 'Updated sample papers' },
        { title: 'Kautilya In-house CUET Modules', detail: 'Topic-wise short notes, formula sheets, and test papers' },
    ];

    return (
        <section className="py-16 bg-white">
            <div className="container mx-auto px-4 max-w-6xl">
                <h2 className="text-3xl md:text-4xl font-bold text-center text-green-700 mb-10">How to Get Started with Our CUET Coaching?</h2>

                <ol className="grid md:grid-cols-4 gap-6 mb-12">
                    {steps.map((step, index) => (
                        <li key={index} className="text-center p-6 bg-green-50 rounded-lg shadow-lg border-t-8 border-green-500">
                            <span className="step-number block text-5xl font-extrabold text-green-700 mb-3">{index + 1}</span>
                            <p className="text-lg text-gray-700 font-medium">{step}</p>
                        </li>
                    ))}
                </ol>

                <div className="text-center mb-16">
                    <a
                        href="tel:+919996732928"
                        className="secondary-cta-btn inline-block bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-3 px-8 rounded-full text-xl shadow-lg transition duration-300 transform hover:scale-105"
                    >
                        📞 Call Now to Book Your Demo: +91-9996732928
                    </a>
                </div>

                <div className="grid md:grid-cols-2 gap-12">
                    <div className="success-tips p-6 bg-blue-50 rounded-lg shadow-inner">
                        <h3 className="text-2xl font-bold text-blue-800 mb-4 border-b pb-2">CUET Success Tips from Kautilya Experts</h3>
                        <ul className="space-y-3">
                            {tips.map((tip, index) => (
                                <li key={index} className="flex items-start text-gray-700">
                                    <span className="text-2xl mr-3 flex-shrink-0">{tip.split(' ')[0]}</span>
                                    <p className="font-medium">{tip.substring(tip.indexOf(' ') + 1)}</p>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="books p-6 bg-indigo-50 rounded-lg shadow-inner">
                        <h3 className="text-2xl font-bold text-indigo-800 mb-4 border-b pb-2">Top CUET Reference Books Recommended by Our Faculty</h3>
                        <ul className="space-y-3">
                            {books.map((book, index) => (
                                <li key={index} className="text-gray-700">
                                    <p className="font-semibold text-indigo-600">▪ {book.title}</p>
                                    <p className="text-sm ml-4 italic">({book.detail})</p>
                                </li>
                            ))}
                        </ul>
                        <p className="note mt-4 text-sm italic text-gray-600">These hand-picked materials ensure that your preparation remains focused and effective.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HowToStart;