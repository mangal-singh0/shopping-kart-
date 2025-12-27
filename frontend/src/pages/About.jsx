import { CheckCircle, Heart, Truck, Lock } from 'lucide-react';

const About = () => {
    return (
        <div className="min-h-screen pt-20">
            {/* Hero Section */}
            <section className="relative h-[60vh] bg-gradient-to-br from-brand-red/10 via-white to-brand-grey flex items-center justify-center overflow-hidden">
                <div className="text-center max-w-4xl px-6 animate-fadeInUp">
                    <h1 className="text-6xl font-luxury font-bold mb-6 tracking-tight animate-slideDown">About Awadh Vastram</h1>
                    <p className="text-xl text-gray-700 leading-relaxed animate-fadeInUp delay-200">
                        Redefining ethnic elegance with timeless designs that celebrate Indian heritage and modern craftsmanship.
                    </p>
                </div>
            </section>

            {/* Our Story Section */}
            <section className="max-w-7xl mx-auto px-6 py-20">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="animate-fadeInLeft">
                        <h2 className="text-4xl font-luxury font-bold mb-6">Our Story</h2>
                        <div className="space-y-4 text-gray-700 leading-relaxed">
                            <p className="animate-fadeInUp delay-100">
                                Founded with a passion for preserving India's rich textile heritage, Awadh Vastram has grown from a small boutique to a trusted name in ethnic fashion. Our journey began with a simple belief: traditional wear should embrace both authenticity and contemporary style.
                            </p>
                            <p className="animate-fadeInUp delay-200">
                                Every piece in our collection tells a story of skilled artisans, carefully selected fabrics, and attention to detail that sets us apart. We bridge the gap between tradition and modernity, offering garments that resonate with today's fashion-conscious individuals while honoring timeless craftsmanship.
                            </p>
                            <p className="animate-fadeInUp delay-300">
                                From handcrafted sarees to exquisitely tailored kurtas, each creation reflects our commitment to quality, comfort, and elegance. We work directly with weavers and artisans across India, ensuring fair practices and preserving traditional techniques for future generations.
                            </p>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 animate-fadeInRight">
                        <div className="bg-brand-grey p-6 rounded-lg hover-lift animate-scaleIn delay-100">
                            <div className="text-4xl font-bold text-brand-red mb-2">500+</div>
                            <div className="text-sm uppercase tracking-wide">Unique Designs</div>
                        </div>
                        <div className="bg-brand-grey p-6 rounded-lg hover-lift animate-scaleIn delay-200">
                            <div className="text-4xl font-bold text-brand-red mb-2">10K+</div>
                            <div className="text-sm uppercase tracking-wide">Happy Customers</div>
                        </div>
                        <div className="bg-brand-grey p-6 rounded-lg hover-lift animate-scaleIn delay-300">
                            <div className="text-4xl font-bold text-brand-red mb-2">50+</div>
                            <div className="text-sm uppercase tracking-wide">Artisan Partners</div>
                        </div>
                        <div className="bg-brand-grey p-6 rounded-lg hover-lift animate-scaleIn delay-400">
                            <div className="text-4xl font-bold text-brand-red mb-2">5★</div>
                            <div className="text-sm uppercase tracking-wide">Customer Rating</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="bg-brand-grey py-20">
                <div className="max-w-7xl mx-auto px-6">
                    <h2 className="text-4xl font-luxury font-bold text-center mb-12 animate-fadeInUp">Our Values</h2>
                    <div className="grid md:grid-cols-4 gap-8">
                        <div className="text-center animate-fadeInUp delay-100">
                            <div className="inline-flex items-center justify-center w-16 h-16 bg-brand-red rounded-full mb-4 hover-scale">
                                <CheckCircle className="text-white" size={32} />
                            </div>
                            <h3 className="font-bold text-lg mb-2">Quality First</h3>
                            <p className="text-sm text-gray-600">
                                Every garment undergoes rigorous quality checks to ensure perfection.
                            </p>
                        </div>
                        <div className="text-center animate-fadeInUp delay-200">
                            <div className="inline-flex items-center justify-center w-16 h-16 bg-brand-red rounded-full mb-4 hover-scale">
                                <Heart className="text-white" size={32} />
                            </div>
                            <h3 className="font-bold text-lg mb-2">Handcrafted Love</h3>
                            <p className="text-sm text-gray-600">
                                Supporting artisans and preserving traditional craftsmanship.
                            </p>
                        </div>
                        <div className="text-center animate-fadeInUp delay-300">
                            <div className="inline-flex items-center justify-center w-16 h-16 bg-brand-red rounded-full mb-4 hover-scale">
                                <Truck className="text-white" size={32} />
                            </div>
                            <h3 className="font-bold text-lg mb-2">Fast Delivery</h3>
                            <p className="text-sm text-gray-600">
                                Reliable shipping across India with timely delivery guarantees.
                            </p>
                        </div>
                        <div className="text-center animate-fadeInUp delay-400">
                            <div className="inline-flex items-center justify-center w-16 h-16 bg-brand-red rounded-full mb-4 hover-scale">
                                <Lock className="text-white" size={32} />
                            </div>
                            <h3 className="font-bold text-lg mb-2">Secure Shopping</h3>
                            <p className="text-sm text-gray-600">
                                Safe payments and data protection for your peace of mind.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission Section */}
            <section className="max-w-7xl mx-auto px-6 py-20">
                <div className="text-center max-w-3xl mx-auto animate-fadeInUp">
                    <h2 className="text-4xl font-luxury font-bold mb-6 animate-slideDown">Our Mission</h2>
                    <p className="text-lg text-gray-700 leading-relaxed animate-fadeInUp delay-200">
                        To make authentic, high-quality ethnic wear accessible to everyone while empowering artisan communities and preserving India's rich textile traditions. We believe fashion should be sustainable, ethical, and celebrate our cultural heritage with pride.
                    </p>
                </div>
            </section>

            {/* CTA Section */}
            <section className="bg-gradient-to-r from-brand-red to-red-700 text-white py-16 animate-fadeIn">
                <div className="max-w-4xl mx-auto text-center px-6">
                    <h2 className="text-3xl font-luxury font-bold mb-4 animate-fadeInUp">Experience Timeless Elegance</h2>
                    <p className="mb-8 text-lg opacity-90 animate-fadeInUp delay-100">
                        Discover our curated collection of ethnic wear designed for the modern you.
                    </p>
                    <a
                        href="/shop"
                        className="inline-block bg-white text-brand-red px-8 py-3 rounded-full font-semibold uppercase tracking-wide hover:bg-brand-grey premium-transition hover-lift animate-scaleIn delay-200"
                    >
                        Shop Now
                    </a>
                </div>
            </section>
        </div>
    );
};

export default About;
