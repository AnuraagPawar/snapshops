import React from 'react';

const Science = () => {
    return (
        <div className="bg-black min-h-screen font-sans text-white">
            {/* Hero */}
            <div className="relative h-[60vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black z-10"></div>
                <img
                    src="https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                    alt="Technology"
                    className="absolute inset-0 w-full h-full object-cover opacity-50"
                />
                <div className="relative z-20 text-center px-6">
                    <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">
                        SnapShop Science
                    </h1>
                    <p className="text-2xl text-gray-300 max-w-3xl mx-auto font-light">
                        Innovating at the intersection of commerce, logistics, and artificial intelligence.
                    </p>
                </div>
            </div>

            {/* Content Grid */}
            <div className="max-w-7xl mx-auto px-6 py-24">
                <div className="grid md:grid-cols-2 gap-16 items-center mb-32">
                    <div>
                        <div className="text-blue-500 font-mono mb-4 text-sm">01 / ARTIFICIAL INTELLIGENCE</div>
                        <h2 className="text-4xl font-bold mb-6">Personalization at Scale</h2>
                        <p className="text-gray-400 text-lg leading-relaxed mb-8">
                            Our recommendation engines process petabytes of data in real-time to curate a shopping experience that is uniquely yours. By understanding context and intent, we predict what you need before you even search for it.
                        </p>
                        <button className="text-white border-b border-blue-500 pb-1 hover:text-blue-400 transition-colors">Learn about our AI models</button>
                    </div>
                    <div className="bg-gray-900 rounded-2xl p-8 aspect-video flex items-center justify-center border border-gray-800">
                        <div className="text-6xl">🧠</div>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-16 items-center mb-32">
                    <div className="order-2 md:order-1 bg-gray-900 rounded-2xl p-8 aspect-video flex items-center justify-center border border-gray-800">
                        <div className="text-6xl">📦</div>
                    </div>
                    <div className="order-1 md:order-2">
                        <div className="text-purple-500 font-mono mb-4 text-sm">02 / LOGISTICS</div>
                        <h2 className="text-4xl font-bold mb-6">The Last Mile Problem</h2>
                        <p className="text-gray-400 text-lg leading-relaxed mb-8">
                            We're optimizing delivery routes using quantum-inspired algorithms to reduce carbon footprint and ensure faster deliveries. Our smart logistics network adapts to traffic and weather in real-time.
                        </p>
                        <button className="text-white border-b border-purple-500 pb-1 hover:text-purple-400 transition-colors">Explore our logistics tech</button>
                    </div>
                </div>

                <div className="text-center py-20 border-t border-gray-800">
                    <h2 className="text-3xl font-bold mb-6">Join our Research Team</h2>
                    <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
                        We are looking for data scientists, ML engineers, and researchers to help us build the future of commerce.
                    </p>
                    <button className="bg-white text-black font-bold py-3 px-8 rounded-full hover:bg-gray-200 transition-colors">
                        View Research Roles
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Science;
