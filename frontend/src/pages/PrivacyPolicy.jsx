import { Shield, Eye, Lock, Mail, FileText, RefreshCw } from 'lucide-react';

const PrivacyPolicy = () => {
    const lastUpdated = "December 27, 2025";

    return (
        <div className="min-h-screen pt-20 bg-white">
            {/* Header */}
            <section className="bg-gradient-to-br from-brand-red/10 via-white to-brand-grey py-16 animate-fadeIn">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <Shield className="inline-block text-brand-red mb-4 animate-scaleIn" size={48} />
                    <h1 className="text-5xl font-luxury font-bold mb-4 animate-slideDown">Privacy Policy</h1>
                    <p className="text-gray-600 animate-fadeInUp delay-100">Last Updated: {lastUpdated}</p>
                </div>
            </section>

            {/* Content */}
            <div className="max-w-4xl mx-auto px-6 py-12">
                {/* Introduction */}
                <section className="mb-12 animate-fadeInUp delay-200">
                    <p className="text-lg text-gray-700 leading-relaxed mb-4">
                        At Awadh Vastram, we value your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your data when you visit our website or make a purchase.
                    </p>
                    <p className="text-gray-700 leading-relaxed">
                        By using our services, you agree to the collection and use of information in accordance with this policy. If you do not agree with our policies and practices, please do not use our services.
                    </p>
                </section>

                {/* Information We Collect */}
                <section className="mb-12 animate-fadeInLeft delay-100">
                    <div className="flex items-center gap-3 mb-4">
                        <FileText className="text-brand-red hover-scale" size={28} />
                        <h2 className="text-3xl font-luxury font-bold">Information We Collect</h2>
                    </div>
                    <div className="space-y-4 text-gray-700 leading-relaxed">
                        <div className="animate-fadeInUp delay-200">
                            <h3 className="font-bold text-lg mb-2">Personal Information</h3>
                            <p>When you create an account or make a purchase, we collect:</p>
                            <ul className="list-disc list-inside ml-4 mt-2 space-y-1">
                                <li className="hover:text-brand-red premium-transition">Full name</li>
                                <li className="hover:text-brand-red premium-transition">Email address</li>
                                <li className="hover:text-brand-red premium-transition">Phone number</li>
                                <li className="hover:text-brand-red premium-transition">Shipping and billing addresses</li>
                                <li className="hover:text-brand-red premium-transition">Payment information (processed securely through payment gateways)</li>
                            </ul>
                        </div>
                        <div className="animate-fadeInUp delay-300">
                            <h3 className="font-bold text-lg mb-2">Automatically Collected Information</h3>
                            <p>When you browse our website, we may collect:</p>
                            <ul className="list-disc list-inside ml-4 mt-2 space-y-1">
                                <li className="hover:text-brand-red premium-transition">IP address and browser type</li>
                                <li className="hover:text-brand-red premium-transition">Device information and operating system</li>
                                <li className="hover:text-brand-red premium-transition">Pages visited and time spent on our site</li>
                                <li className="hover:text-brand-red premium-transition">Referring website addresses</li>
                                <li className="hover:text-brand-red premium-transition">Cookies and similar tracking technologies</li>
                            </ul>
                        </div>
                    </div>
                </section>

                {/* How We Use Your Information */}
                <section className="mb-12 animate-fadeInRight delay-100">
                    <div className="flex items-center gap-3 mb-4">
                        <Eye className="text-brand-red hover-scale" size={28} />
                        <h2 className="text-3xl font-luxury font-bold">How We Use Your Information</h2>
                    </div>
                    <div className="text-gray-700 leading-relaxed animate-fadeInUp delay-200">
                        <p className="mb-3">We use the information we collect for the following purposes:</p>
                        <ul className="list-disc list-inside ml-4 space-y-2">
                            <li className="hover:text-brand-red premium-transition">Process and fulfill your orders</li>
                            <li className="hover:text-brand-red premium-transition">Communicate with you about your purchases and account</li>
                            <li className="hover:text-brand-red premium-transition">Send promotional emails and marketing communications (with your consent)</li>
                            <li className="hover:text-brand-red premium-transition">Improve our website, products, and services</li>
                            <li className="hover:text-brand-red premium-transition">Prevent fraud and enhance security</li>
                            <li className="hover:text-brand-red premium-transition">Comply with legal obligations</li>
                            <li className="hover:text-brand-red premium-transition">Analyze website usage and user behavior to enhance user experience</li>
                        </ul>
                    </div>
                </section>

                {/* Data Security */}
                <section className="mb-12 animate-fadeInLeft delay-200">
                    <div className="flex items-center gap-3 mb-4">
                        <Lock className="text-brand-red hover-scale" size={28} />
                        <h2 className="text-3xl font-luxury font-bold">Data Security</h2>
                    </div>
                    <div className="text-gray-700 leading-relaxed space-y-3 animate-fadeInUp delay-100">
                        <p>
                            We implement industry-standard security measures to protect your personal information from unauthorized access, disclosure, alteration, or destruction. This includes:
                        </p>
                        <ul className="list-disc list-inside ml-4 space-y-2">
                            <li className="hover:text-brand-red premium-transition">SSL encryption for all data transmission</li>
                            <li className="hover:text-brand-red premium-transition">Secure payment processing through trusted third-party providers</li>
                            <li className="hover:text-brand-red premium-transition">Regular security audits and updates</li>
                            <li className="hover:text-brand-red premium-transition">Restricted access to personal data on a need-to-know basis</li>
                        </ul>
                        <p>
                            However, no method of transmission over the Internet is 100% secure. While we strive to protect your information, we cannot guarantee absolute security.
                        </p>
                    </div>
                </section>

                {/* Sharing Your Information */}
                <section className="mb-12 animate-fadeInRight delay-200">
                    <div className="flex items-center gap-3 mb-4">
                        <RefreshCw className="text-brand-red hover-scale" size={28} />
                        <h2 className="text-3xl font-luxury font-bold">Sharing Your Information</h2>
                    </div>
                    <div className="text-gray-700 leading-relaxed space-y-3 animate-fadeInUp delay-100">
                        <p>We may share your information with:</p>
                        <ul className="list-disc list-inside ml-4 space-y-2">
                            <li className="hover:text-brand-red premium-transition"><strong>Service Providers:</strong> Third-party companies that help us operate our business (e.g., payment processors, shipping companies, email service providers)</li>
                            <li className="hover:text-brand-red premium-transition"><strong>Legal Requirements:</strong> When required by law, court order, or governmental regulations</li>
                            <li className="hover:text-brand-red premium-transition"><strong>Business Transfers:</strong> In the event of a merger, acquisition, or sale of assets</li>
                        </ul>
                        <p className="font-semibold">
                            We do NOT sell, rent, or trade your personal information to third parties for their marketing purposes.
                        </p>
                    </div>
                </section>

                {/* Cookies */}
                <section className="mb-12 animate-fadeInLeft delay-300">
                    <h2 className="text-3xl font-luxury font-bold mb-4">Cookies and Tracking Technologies</h2>
                    <div className="text-gray-700 leading-relaxed space-y-3 animate-fadeInUp delay-100">
                        <p>
                            Our website uses cookies to enhance your browsing experience. Cookies are small text files stored on your device that help us:
                        </p>
                        <ul className="list-disc list-inside ml-4 space-y-2">
                            <li className="hover:text-brand-red premium-transition">Remember your preferences and login information</li>
                            <li className="hover:text-brand-red premium-transition">Analyze site traffic and usage patterns</li>
                            <li className="hover:text-brand-red premium-transition">Provide personalized content and recommendations</li>
                        </ul>
                        <p>
                            You can control cookies through your browser settings. However, disabling cookies may affect your ability to use certain features of our website.
                        </p>
                    </div>
                </section>

                {/* Your Rights */}
                <section className="mb-12 animate-fadeInRight delay-300">
                    <h2 className="text-3xl font-luxury font-bold mb-4">Your Rights</h2>
                    <div className="text-gray-700 leading-relaxed space-y-3 animate-fadeInUp delay-100">
                        <p>You have the right to:</p>
                        <ul className="list-disc list-inside ml-4 space-y-2">
                            <li className="hover:text-brand-red premium-transition">Access, update, or delete your personal information</li>
                            <li className="hover:text-brand-red premium-transition">Opt-out of marketing communications at any time</li>
                            <li className="hover:text-brand-red premium-transition">Request a copy of the data we hold about you</li>
                            <li className="hover:text-brand-red premium-transition">Withdraw consent for data processing (where applicable)</li>
                            <li className="hover:text-brand-red premium-transition">Lodge a complaint with a data protection authority</li>
                        </ul>
                        <p>
                            To exercise these rights, please contact us using the information provided below.
                        </p>
                    </div>
                </section>

                {/* Children's Privacy */}
                <section className="mb-12 animate-fadeInLeft delay-400">
                    <h2 className="text-3xl font-luxury font-bold mb-4">Children's Privacy</h2>
                    <p className="text-gray-700 leading-relaxed animate-fadeInUp delay-100">
                        Our services are not intended for individuals under the age of 13. We do not knowingly collect personal information from children. If we become aware that we have collected data from a child without parental consent, we will take steps to delete such information.
                    </p>
                </section>

                {/* Changes to Policy */}
                <section className="mb-12 animate-fadeInRight delay-400">
                    <h2 className="text-3xl font-luxury font-bold mb-4">Changes to This Policy</h2>
                    <p className="text-gray-700 leading-relaxed animate-fadeInUp delay-100">
                        We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. We will notify you of any significant changes by posting the new policy on this page and updating the "Last Updated" date. Your continued use of our services after changes indicates your acceptance of the updated policy.
                    </p>
                </section>

                {/* Contact */}
                <section className="bg-brand-grey p-8 rounded-lg hover-lift animate-scaleIn delay-200">
                    <div className="flex items-center gap-3 mb-4">
                        <Mail className="text-brand-red hover-scale" size={28} />
                        <h2 className="text-3xl font-luxury font-bold">Contact Us</h2>
                    </div>
                    <div className="text-gray-700 leading-relaxed space-y-2">
                        <p>If you have any questions or concerns about this Privacy Policy or our data practices, please contact us:</p>
                        <div className="mt-4 space-y-1">
                            <p className="hover:text-brand-red premium-transition"><strong>Email:</strong> privacy@awadhvastram.com</p>
                            <p className="hover:text-brand-red premium-transition"><strong>Phone:</strong> +91 9177 5XXXXX</p>
                            <p className="hover:text-brand-red premium-transition"><strong>Address:</strong> Awadh Vastram Pvt. Ltd., Lucknow, Uttar Pradesh, India</p>
                        </div>
                    </div>
                </section>

                {/* Consent */}
                <section className="mt-12 p-6 border-l-4 border-brand-red bg-red-50 animate-fadeInUp delay-500">
                    <p className="text-gray-700">
                        <strong>By using our website, you consent to our Privacy Policy and agree to its terms.</strong> If you do not agree, please discontinue use of our services immediately.
                    </p>
                </section>
            </div>
        </div>
    );
};

export default PrivacyPolicy;
