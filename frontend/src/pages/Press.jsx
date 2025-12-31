import React from 'react';

const Press = () => {
    return (
        <div className="bg-white min-h-screen font-sans">
            <div className="bg-gray-900 text-white py-20 px-6">
                <div className="max-w-6xl mx-auto">
                    <div className="text-sm font-bold text-snapshop-orange tracking-widest uppercase mb-4">Newsroom</div>
                    <h1 className="text-5xl font-bold mb-6">SnapShop Press</h1>
                    <p className="text-xl text-gray-400 max-w-2xl">
                        Latest news, updates, and announcements from SnapShop.
                    </p>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-12">
                {/* Main Content */}
                <div className="md:col-span-2 space-y-12">
                    <h2 className="text-2xl font-bold border-b pb-4 mb-8">Recent Stories</h2>

                    {[
                        { date: 'Nov 24, 2025', title: 'SnapShop Announces Record-Breaking Holiday Sales', excerpt: 'Customers shopped more than ever before, with electronics and fashion leading the way.' },
                        { date: 'Oct 15, 2025', title: 'Introducing SnapShop Prime: Faster Delivery, Better Deals', excerpt: 'A new membership program designed to bring the best of SnapShop to loyal customers.' },
                        { date: 'Sep 01, 2025', title: 'SnapShop Expands to 50 New Cities', excerpt: 'Continuing our mission to make online shopping accessible to everyone across the country.' }
                    ].map((news, idx) => (
                        <div key={idx} className="group cursor-pointer">
                            <div className="text-sm text-gray-500 mb-2">{news.date}</div>
                            <h3 className="text-2xl font-bold mb-3 group-hover:text-snapshop-link transition-colors">{news.title}</h3>
                            <p className="text-gray-600 leading-relaxed">{news.excerpt}</p>
                            <div className="mt-4 text-snapshop-link font-bold text-sm group-hover:underline">Read More →</div>
                        </div>
                    ))}
                </div>

                {/* Sidebar */}
                <div className="space-y-10">
                    <div className="bg-gray-50 p-8 rounded-xl border border-gray-100">
                        <h3 className="font-bold text-lg mb-4">Media Contacts</h3>
                        <p className="text-gray-600 text-sm mb-4">
                            For press inquiries, please contact our media relations team.
                        </p>
                        <a href="mailto:press@snapshop.in" className="text-snapshop-link font-bold hover:underline">press@snapshop.in</a>
                    </div>

                    <div className="bg-gray-50 p-8 rounded-xl border border-gray-100">
                        <h3 className="font-bold text-lg mb-4">Brand Assets</h3>
                        <p className="text-gray-600 text-sm mb-6">
                            Download official logos, photos, and b-roll for media use.
                        </p>
                        <button className="w-full bg-white border border-gray-300 font-bold py-2 rounded hover:bg-gray-50 transition-colors">
                            Download Media Kit
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Press;
