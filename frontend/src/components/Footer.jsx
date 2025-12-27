import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-brand-black text-white">
            {/* Main Footer */}
            <div className="max-w-7xl mx-auto px-6 py-12">
                <div className="grid md:grid-cols-4 gap-8">
                    {/* Brand Section */}
                    <div>
                        <img src="/logo.jpg" alt="AWADH VASTRAM" className="h-12 w-auto mb-4" />
                        <p className="text-sm text-gray-400 leading-relaxed">
                            Redefining ethnic elegance with timeless designs that celebrate Indian heritage and modern craftsmanship.
                        </p>
                        <div className="flex gap-4 mt-6">
                            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-brand-red premium-transition">
                                <Facebook size={20} />
                            </a>
                            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-brand-red premium-transition">
                                <Instagram size={20} />
                            </a>
                            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-brand-red premium-transition">
                                <Twitter size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-bold text-lg mb-4 uppercase tracking-wide">Quick Links</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link to="/shop" className="text-gray-400 hover:text-brand-red premium-transition">Shop All</Link>
                            </li>
                            <li>
                                <Link to="/shop?cat=men" className="text-gray-400 hover:text-brand-red premium-transition">Men's Wear</Link>
                            </li>
                            <li>
                                <Link to="/shop?cat=women" className="text-gray-400 hover:text-brand-red premium-transition">Women's Wear</Link>
                            </li>
                            <li>
                                <Link to="/shop?cat=ethnic" className="text-gray-400 hover:text-brand-red premium-transition">Ethnic Collection</Link>
                            </li>
                            <li>
                                <Link to="/cart" className="text-gray-400 hover:text-brand-red premium-transition">Cart</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Customer Service */}
                    <div>
                        <h3 className="font-bold text-lg mb-4 uppercase tracking-wide">Customer Service</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link to="/about" className="text-gray-400 hover:text-brand-red premium-transition">About Us</Link>
                            </li>
                            <li>
                                <Link to="/privacy-policy" className="text-gray-400 hover:text-brand-red premium-transition">Privacy Policy</Link>
                            </li>
                            <li>
                                <a href="#" className="text-gray-400 hover:text-brand-red premium-transition">Terms & Conditions</a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-400 hover:text-brand-red premium-transition">Shipping & Returns</a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-400 hover:text-brand-red premium-transition">FAQs</a>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="font-bold text-lg mb-4 uppercase tracking-wide">Contact Us</h3>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-start gap-3">
                                <MapPin size={18} className="text-brand-red mt-1 flex-shrink-0" />
                                <span className="text-gray-400">Lucknow, Uttar Pradesh, India</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone size={18} className="text-brand-red flex-shrink-0" />
                                <a href="tel:+919177500000" className="text-gray-400 hover:text-brand-red premium-transition">+91 9177 5XXXXX</a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail size={18} className="text-brand-red flex-shrink-0" />
                                <a href="mailto:support@awadhvastram.com" className="text-gray-400 hover:text-brand-red premium-transition">support@awadhvastram.com</a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Footer */}
            <div className="border-t border-gray-800">
                <div className="max-w-7xl mx-auto px-6 py-6">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
                        <p>&copy; {new Date().getFullYear()} Awadh Vastram. All rights reserved.</p>
                        <div className="flex gap-6">
                            <Link to="/privacy-policy" className="hover:text-brand-red premium-transition">Privacy</Link>
                            <a href="#" className="hover:text-brand-red premium-transition">Terms</a>
                            <a href="#" className="hover:text-brand-red premium-transition">Sitemap</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
