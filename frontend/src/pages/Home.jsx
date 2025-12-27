import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Home = () => {
    const collections = [
        { title: 'Men', image: 'https://images.unsplash.com/photo-1516259762381-22954d7d3ad2?q=80&w=2066&auto=format&fit=crop', link: '/shop?cat=men' },
        { title: 'Women', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop', link: '/shop?cat=women' },
        { title: 'Ethnic', image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=1964&auto=format&fit=crop', link: '/shop?cat=ethnic' },
    ];

    return (
        <div className="w-full">
            {/* Hero Section */}
            <section className="relative h-screen w-full overflow-hidden">
                <motion.div
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 2, ease: "easeOut" }}
                    className="absolute inset-0"
                >
                    <img
                        src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=2070&auto=format&fit=crop"
                        className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                        alt="Hero"
                    />
                    <div className="absolute inset-0 bg-black/30" />
                </motion.div>

                <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 1 }}
                        className="text-6xl md:text-8xl font-black tracking-tighter uppercase mb-6"
                    >
                        AWADH VASTRAM<span className="text-brand-red">™</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1, duration: 1 }}
                        className="text-lg md:text-xl font-light tracking-[0.5em] uppercase mb-12"
                    >
                        Revisiting Luxury. Redefining Style.
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.5, duration: 1 }}
                    >
                        <Link to="/shop" className="border border-white px-10 py-4 uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all duration-500">
                            Explore Collection
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Collections Grid */}
            <section className="py-32 px-4 max-w-7xl mx-auto">
                <h2 className="text-xs uppercase tracking-[0.5em] text-center mb-16 text-gray-500">Collections</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {collections.map((col, idx) => (
                        <motion.div
                            key={idx}
                            whileHover={{ y: -10 }}
                            className="relative aspect-[3/4] overflow-hidden group"
                        >
                            <Link to={col.link}>
                                <img src={col.image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt={col.title} />
                                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/40 transition-all duration-500 flex flex-col justify-end p-8 text-white">
                                    <h3 className="text-3xl font-bold uppercase tracking-tighter mb-4">{col.title}</h3>
                                    <p className="text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-500">Shop the look</p>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
