import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Help = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [expandedFaq, setExpandedFaq] = useState(null);
    const navigate = useNavigate();

    const topics = [
        { icon: '🚚', title: 'Where is my stuff?', desc: 'Track your package status', link: '/orders' },
        { icon: '🔄', title: 'Returns & Refunds', desc: 'Return items or check refund status', link: '/returns' },
        { icon: '💳', title: 'Payment Settings', desc: 'Manage cards and UPI', link: '/account/payment' },
        { icon: '🔒', title: 'Account Security', desc: 'Change password or update email', link: '/account/security' },
        { icon: '📦', title: 'Manage Orders', desc: 'Cancel or view order details', link: '/orders' },
        { icon: '🎁', title: 'Gift Cards', desc: 'Redeem or purchase gift cards', link: '/account' },
    ];

    const faqs = [
        {
            question: "How do I track my package?",
            answer: "You can track your package by visiting the 'Your Orders' section. Click on 'Track Package' next to your order to see real-time updates."
        },
        {
            question: "Can I change my delivery address after placing an order?",
            answer: "If your order hasn't shipped yet, you can update the address in 'Your Orders'. Once shipped, the address cannot be changed."
        },
        {
            question: "What if I received a damaged item?",
            answer: "We apologize for the inconvenience. Please visit 'Returns & Refunds' to initiate a return or replacement for the damaged item."
        },
        {
            question: "How do I cancel my Prime membership?",
            answer: "Go to 'Your Account' > 'Prime Membership' and select 'End Membership'. You can continue to enjoy benefits until the current period ends."
        },
        {
            question: "Why was my payment declined?",
            answer: "Payments can be declined due to incorrect card details, insufficient funds, or bank restrictions. Please check your payment method in 'Payment Options'."
        }
    ];

    const filteredFaqs = faqs.filter(faq =>
        faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const toggleFaq = (idx) => {
        setExpandedFaq(expandedFaq === idx ? null : idx);
    };

    return (
        <div className="bg-white min-h-screen font-sans">
            {/* Search Hero */}
            <div className="bg-snapshop-default py-16 px-6 text-center">
                <h1 className="text-3xl font-bold text-white mb-6">Hello. What can we help you with?</h1>
                <div className="max-w-2xl mx-auto relative">
                    <input
                        type="text"
                        placeholder="Type your issue (e.g. where is my stuff?)"
                        className="w-full p-4 rounded-lg shadow-lg focus:outline-none focus:ring-2 focus:ring-snapshop-orange text-gray-800 pl-12"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <span className="absolute left-4 top-4 text-gray-400 text-xl">🔍</span>
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-6 py-12">
                {!searchQuery && (
                    <>
                        <h2 className="text-2xl font-bold text-gray-800 mb-8">Recommended Topics</h2>
                        <div className="grid md:grid-cols-3 gap-6 mb-16">
                            {topics.map((topic, idx) => (
                                <Link to={topic.link} key={idx} className="border border-gray-200 p-6 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors flex gap-4 items-start hover:shadow-md">
                                    <div className="text-3xl">{topic.icon}</div>
                                    <div>
                                        <h3 className="font-bold text-gray-800 mb-1">{topic.title}</h3>
                                        <p className="text-sm text-gray-500">{topic.desc}</p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </>
                )}

                <h2 className="text-2xl font-bold text-gray-800 mb-8">
                    {searchQuery ? 'Search Results' : 'Frequently Asked Questions'}
                </h2>

                {filteredFaqs.length > 0 ? (
                    <div className="space-y-4">
                        {filteredFaqs.map((faq, idx) => (
                            <div key={idx} className="border border-gray-200 rounded-lg overflow-hidden">
                                <div
                                    className="p-4 cursor-pointer hover:bg-gray-50 flex justify-between items-center"
                                    onClick={() => toggleFaq(idx)}
                                >
                                    <span className="font-medium text-gray-800">{faq.question}</span>
                                    <span className={`text-gray-400 transform transition-transform ${expandedFaq === idx ? 'rotate-180' : ''}`}>▼</span>
                                </div>
                                {expandedFaq === idx && (
                                    <div className="p-4 bg-gray-50 text-gray-600 text-sm border-t border-gray-200">
                                        {faq.answer}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-10 text-gray-500">
                        No results found for "{searchQuery}". Try searching for "track", "return", or "payment".
                    </div>
                )}
            </div>
        </div>
    );
};

export default Help;
