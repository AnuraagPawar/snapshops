import React from 'react';

const About = () => {
    return (
        <div className="bg-white min-h-screen font-sans">
            {/* Hero Section */}
            <div className="relative bg-snapshop-default text-white py-24 px-6 text-center overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                <div className="relative z-10 max-w-4xl mx-auto">
                    <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">Reinventing Commerce</h1>
                    <p className="text-xl md:text-2xl text-indigo-100 max-w-2xl mx-auto leading-relaxed">
                        SnapShop is driven by a single purpose: to make the world's best shopping experience available to everyone, everywhere.
                    </p>
                </div>
            </div>

            {/* Stats Section */}
            <div className="py-16 bg-gray-50 border-b border-gray-100">
                <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                    <div>
                        <div className="text-4xl font-bold text-snapshop-default mb-2">10M+</div>
                        <div className="text-gray-600 font-medium">Happy Customers</div>
                    </div>
                    <div>
                        <div className="text-4xl font-bold text-snapshop-default mb-2">50k+</div>
                        <div className="text-gray-600 font-medium">Sellers</div>
                    </div>
                    <div>
                        <div className="text-4xl font-bold text-snapshop-default mb-2">100+</div>
                        <div className="text-gray-600 font-medium">Cities Covered</div>
                    </div>
                    <div>
                        <div className="text-4xl font-bold text-snapshop-default mb-2">24/7</div>
                        <div className="text-gray-600 font-medium">Support</div>
                    </div>
                </div>
            </div>

            {/* Our Story */}
            <div className="py-20 px-6">
                <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
                        <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                            Founded in 2024, SnapShop began with a simple idea: what if online shopping felt less like a transaction and more like an experience?
                        </p>
                        <p className="text-lg text-gray-600 leading-relaxed">
                            From our humble beginnings in a small garage to becoming a global leader in e-commerce, we've stayed true to our core values of customer obsession, passion for invention, and commitment to operational excellence.
                        </p>
                    </div>
                    <div className="bg-gray-200 rounded-2xl h-80 w-full shadow-xl transform rotate-2 hover:rotate-0 transition-transform duration-500 overflow-hidden">
                        <img src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1632&q=80" alt="Office meeting" className="w-full h-full object-cover" />
                    </div>
                </div>
            </div>

            {/* Values */}
            <div className="py-20 bg-gray-900 text-white px-6">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-3xl font-bold mb-12 text-center">Our Core Values</h2>
                    <div className="grid md:grid-cols-3 gap-10">
                        <div className="bg-gray-800 p-8 rounded-xl hover:bg-gray-700 transition-colors">
                            <div className="text-snapshop-orange text-4xl mb-4">💡</div>
                            <h3 className="text-xl font-bold mb-3">Innovation First</h3>
                            <p className="text-gray-400">We don't just follow trends; we set them. We are constantly experimenting to improve the customer experience.</p>
                        </div>
                        <div className="bg-gray-800 p-8 rounded-xl hover:bg-gray-700 transition-colors">
                            <div className="text-snapshop-orange text-4xl mb-4">🤝</div>
                            <h3 className="text-xl font-bold mb-3">Customer Obsession</h3>
                            <p className="text-gray-400">Leaders start with the customer and work backwards. We work vigorously to earn and keep customer trust.</p>
                        </div>
                        <div className="bg-gray-800 p-8 rounded-xl hover:bg-gray-700 transition-colors">
                            <div className="text-snapshop-orange text-4xl mb-4">🚀</div>
                            <h3 className="text-xl font-bold mb-3">Think Big</h3>
                            <p className="text-gray-400">Thinking small is a self-fulfilling prophecy. We create and communicate a bold direction that inspires results.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
