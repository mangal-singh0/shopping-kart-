import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../utils/api';

const Shop = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchParams] = useSearchParams();
    const category = searchParams.get('cat');

    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            try {
                const endpoint = category ? `/products/category/${category}` : '/products';
                const res = await api.get(endpoint);
                setProducts(res.data);
            } catch (err) {
                console.error(err);
            }
            setLoading(false);
        };
        fetchProducts();
    }, [category]);

    return (
        <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-baseline mb-12 gap-4">
                <h2 className="text-4xl font-bold uppercase tracking-tighter">
                    {category ? `${category} Collection` : 'All Products'}
                </h2>
                <div className="flex gap-8 text-xs uppercase tracking-widest text-gray-400">
                    <Link to="/shop" className={!category ? 'text-black font-bold' : 'hover:text-black'}>All</Link>
                    <Link to="/shop?cat=men" className={category === 'men' ? 'text-black font-bold' : 'hover:text-black'}>Men</Link>
                    <Link to="/shop?cat=women" className={category === 'women' ? 'text-black font-bold' : 'hover:text-black'}>Women</Link>
                    <Link to="/shop?cat=ethnic" className={category === 'ethnic' ? 'text-black font-bold' : 'hover:text-black'}>Ethnic</Link>
                </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-12">
                <AnimatePresence>
                    {products.map((product) => (
                        <motion.div
                            key={product.id}
                            layout
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="group"
                        >
                            <Link to={`/product/${product.id}`}>
                                <div className="aspect-[3/4] overflow-hidden bg-gray-100 mb-4">
                                    <img
                                        src={product.images?.[0]}
                                        alt={product.name}
                                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                                    />
                                </div>
                                <h3 className="text-sm font-medium uppercase tracking-tight mb-1">{product.name}</h3>
                                <p className="text-sm text-gray-500">₹{product.price}</p>
                            </Link>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {!loading && products.length === 0 && (
                <div className="text-center py-20">
                    <p className="text-gray-400 uppercase tracking-widest">No products found for this collection.</p>
                </div>
            )}
        </div>
    );
};

export default Shop;
