import React from 'react';

const PrivacyNotice = () => {
    return (
        <div className="bg-white min-h-screen py-10 px-4 font-sans">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-800 mb-6">Privacy Notice</h1>
                <div className="prose max-w-none text-gray-700">
                    <p className="mb-4">Last updated: November 24, 2025</p>
                    <p className="mb-4">We know that you care how information about you is used and shared, and we appreciate your trust that we will do so carefully and sensibly. This Privacy Notice describes how SnapShop.in and its affiliates collect and process your personal information through SnapShop websites, devices, products, services, online and physical stores, and applications that reference this Privacy Notice.</p>

                    <h2 className="text-xl font-bold mt-6 mb-3">What Personal Information About Customers Does SnapShop Collect?</h2>
                    <p className="mb-4">We collect your personal information in order to provide and continually improve our products and services.</p>

                    <h2 className="text-xl font-bold mt-6 mb-3">For What Purposes Does SnapShop Use Your Personal Information?</h2>
                    <p className="mb-4">We use your personal information to operate, provide, develop, and improve the products and services that we offer our customers. These purposes include:</p>
                    <ul className="list-disc pl-5 mb-4">
                        <li>Purchase and delivery of products and services.</li>
                        <li>Provide, troubleshoot, and improve SnapShop Services.</li>
                        <li>Recommendations and personalization.</li>
                        <li>Comply with legal obligations.</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default PrivacyNotice;
