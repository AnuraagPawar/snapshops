import React from 'react';

const Careers = () => {
    return (
        <div className="bg-white min-h-screen font-sans">
            {/* Hero */}
            <div className="bg-gradient-to-r from-blue-900 to-snapshop-default text-white py-24 px-6 text-center">
                <h1 className="text-5xl font-bold mb-6">Build the Future with Us</h1>
                <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-10">
                    Join a team of builders, dreamers, and doers. We're looking for passionate people to help us revolutionize the way the world shops.
                </p>
                <button className="bg-snapshop-yellow text-gray-900 font-bold py-3 px-8 rounded-full hover:bg-snapshop-orange transition-colors shadow-lg transform hover:scale-105">
                    View Open Roles
                </button>
            </div>

            {/* Benefits */}
            <div className="py-20 px-6 max-w-6xl mx-auto">
                <h2 className="text-3xl font-bold text-center mb-16 text-gray-800">Why SnapShop?</h2>
                <div className="grid md:grid-cols-3 gap-12">
                    <div className="text-center">
                        <div className="bg-blue-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">🏥</div>
                        <h3 className="text-xl font-bold mb-3">Comprehensive Health</h3>
                        <p className="text-gray-600">Top-tier medical, dental, and vision coverage for you and your family.</p>
                    </div>
                    <div className="text-center">
                        <div className="bg-green-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">💰</div>
                        <h3 className="text-xl font-bold mb-3">Competitive Pay</h3>
                        <p className="text-gray-600">Market-leading salaries and equity packages so you share in our success.</p>
                    </div>
                    <div className="text-center">
                        <div className="bg-purple-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">⚖️</div>
                        <h3 className="text-xl font-bold mb-3">Work-Life Balance</h3>
                        <p className="text-gray-600">Flexible working hours and generous paid time off to recharge.</p>
                    </div>
                </div>
            </div>

            {/* Open Roles Mockup */}
            <div className="bg-gray-50 py-20 px-6">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl font-bold mb-10 text-gray-800">Open Positions</h2>
                    <div className="space-y-4">
                        {[
                            { title: 'Senior Software Engineer', dept: 'Engineering', loc: 'Bangalore, India' },
                            { title: 'Product Manager', dept: 'Product', loc: 'Remote' },
                            { title: 'UX Designer', dept: 'Design', loc: 'Mumbai, India' },
                            { title: 'Data Scientist', dept: 'Data', loc: 'Bangalore, India' }
                        ].map((job, idx) => (
                            <div key={idx} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow flex justify-between items-center cursor-pointer border border-gray-100">
                                <div>
                                    <h3 className="font-bold text-lg text-snapshop-link hover:underline">{job.title}</h3>
                                    <div className="text-sm text-gray-500 mt-1">{job.dept} • {job.loc}</div>
                                </div>
                                <button className="text-snapshop-default font-bold border border-snapshop-default px-4 py-2 rounded hover:bg-snapshop-default hover:text-white transition-colors">
                                    Apply
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Careers;
