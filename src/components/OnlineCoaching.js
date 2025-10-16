import React from 'react';

const OnlineCoaching = () => {
    const onlineFeatures = [
        "💻 Live + Recorded Lectures",
        "📚 Digital Study Materials (PDFs & Notes)",
        "🧾 Mock Tests & Progress Analytics",
        "📞 Faculty Mentorship Calls",
        "🕒 Flexible Timings for School Students",
        "💬 Unlimited Doubt Sessions",
    ];

    const courseFeatures = [
        "🎯 Excellent Faculty: Expert educators with deep subject mastery.",
        "📈 Regular Assessment: Weekly tests and personalized feedback.",
        "💬 Unlimited Doubt Clearing: One-on-one guidance till you’re confident.",
        "💰 Affordable Fees: Quality CUET coaching that fits every budget.",
        "🏫 Online + Offline Options: Learn your way – flexible & accessible.",
        "🖥️ Smart Classrooms: Digital boards, test dashboards & real-time analysis.",
    ];

    const usps = [
        '✨ 10+ Years of Academic Excellence',
        '✨ 360° CUET Preparation – From Basics to Advance',
        '✨ Weekly Performance Reports',
        '✨ Personalized Mentorship',
        '✨ Affordable Fee Plans',
        '✨ 24×7 Student Support',
    ];

    return (
        <section className="py-16 bg-blue-900 text-white">
            <div className="container mx-auto px-6 max-w-7xl">
                <h2 className="text-3xl md:text-4xl font-bold text-center text-yellow-400 mb-4">CUET Online Coaching – Study Anytime, Anywhere</h2>
                <p className="text-center text-xl text-gray-300 mb-12">
                    Join India’s most interactive CUET Online Program designed for students who prefer learning at their own pace.
                </p>

                {/* Course Features Grid */}
                <div className="grid md:grid-cols-3 gap-10 mb-12">
                    <div className="online-features p-8 bg-blue-800 rounded-xl shadow-2xl border-t-4 border-yellow-400">
                        <h3 className="text-2xl font-bold mb-4 text-white">Online Program Benefits</h3>
                        <ul className="space-y-3 text-lg">
                            {onlineFeatures.map((feature, index) => (
                                <li key={index} className="flex items-center text-gray-200">
                                    <span className="mr-3 text-xl text-yellow-400">{feature.split(' ')[0]}</span>
                                    {feature.substring(feature.indexOf(' ') + 1)}
                                </li>
                            ))}
                        </ul>
                        <p className="mt-6 italic text-sm text-gray-400">Prepare effectively from the comfort of your home without compromising on quality.</p>
                    </div>

                    <div className="course-features p-8 bg-blue-800 rounded-xl shadow-2xl border-t-4 border-green-400">
                        <h3 className="text-2xl font-bold mb-4 text-white">CUET Course Features (Offline/Online)</h3>
                        <ul className="space-y-3 text-lg">
                            {courseFeatures.map((feature, index) => (
                                <li key={index} className="flex items-center text-gray-200">
                                    <span className="mr-3 text-xl text-green-400">{feature.split(' ')[0]}</span>
                                    {feature.substring(feature.indexOf(' ') + 1)}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="usps p-8 bg-blue-800 rounded-xl shadow-2xl border-t-4 border-indigo-400">
                        <h3 className="text-2xl font-bold mb-4 text-white">Our Unique Strengths (USPs)</h3>
                        <ul className="space-y-3 text-lg">
                            {usps.map((usp, index) => (
                                <li key={index} className="flex items-center text-gray-200">
                                    <span className="mr-3 text-xl text-indigo-400">{usp.split(' ')[0]}</span>
                                    {usp.substring(usp.indexOf(' ') + 1)}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default OnlineCoaching;