import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../utils/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Star, StarOff, Camera, MessageSquare, User as UserIcon } from 'lucide-react';

const ProductDetail = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [selectedSize, setSelectedSize] = useState('');
    const [selectedColor, setSelectedColor] = useState('');
    const { addToCart } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();

    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await api.get(`/products/${id}`);
                setProduct(res.data);
                if (res.data.sizes?.length) setSelectedSize(res.data.sizes[0]);
                if (res.data.colors?.length) setSelectedColor(res.data.colors[0]);
            } catch (err) {
                console.error(err);
            }
        };
        fetchProduct();
    }, [id]);

    if (!product) return <div className="pt-32 text-center uppercase tracking-widest text-xs">Loading...</div>;

    const handleAddToCart = () => {
        addToCart(product, selectedSize, selectedColor);
        navigate('/cart');
    };

    const renderStars = (count, size = 16) => {
        return (
            <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                        key={s}
                        size={size}
                        fill={s <= count ? "#A80000" : "none"}
                        className={s <= count ? "text-brand-red" : "text-gray-300"}
                    />
                ))}
            </div>
        );
    };

    const nextImage = () => {
        setCurrentImageIndex((prev) => (prev + 1) % product.images.length);
    };

    const prevImage = () => {
        setCurrentImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length);
    };

    return (
        <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto flex flex-col md:flex-row gap-16">
            {/* Image Gallery */}
            <div className="md:w-2/3 relative group">
                <motion.div
                    key={currentImageIndex}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="aspect-[3/4] overflow-hidden bg-gray-100"
                >
                    <img src={product.images?.[currentImageIndex]} className="w-full h-full object-cover" alt={product.name} />
                </motion.div>

                {product.images?.length > 1 && (
                    <>
                        <button onClick={prevImage} className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/50 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            ←
                        </button>
                        <button onClick={nextImage} className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/50 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            →
                        </button>
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                            {product.images.map((_, idx) => (
                                <div key={idx} className={`h-1 w-8 ${idx === currentImageIndex ? 'bg-black' : 'bg-gray-300'}`} />
                            ))}
                        </div>
                    </>
                )}
            </div>

            {/* Details */}
            <div className="md:w-1/3 space-y-8">
                <div>
                    <div className="flex items-center gap-4 mb-2">
                        <h1 className="text-3xl font-bold uppercase tracking-tighter">{product.name}</h1>
                        <div className="flex items-center gap-2">
                            {renderStars(Math.round(product.averageRating || 0))}
                            <span className="text-xs text-gray-400">({product.reviews?.length || 0})</span>
                        </div>
                    </div>
                    <p className="text-xl text-gray-400">₹{product.price}</p>
                </div>

                <p className="text-sm text-gray-600 leading-relaxed font-light">
                    {product.description || "A luxury piece from AWADH VASTRAM, crafted with premium fabrics and attention to detail. This piece embodies our commitment to timeless fashion."}
                </p>

                {/* Color Selector */}
                <div>
                    <h4 className="text-xs uppercase tracking-[0.3em] text-gray-400 mb-4">Color</h4>
                    <div className="flex gap-4">
                        {product.colors?.map(col => (
                            <button
                                key={col}
                                onClick={() => setSelectedColor(col)}
                                className={`w-8 h-8 border uppercase text-[10px] ${selectedColor === col ? 'border-black' : 'border-gray-200 text-gray-300'}`}
                            >
                                {col.slice(0, 1)}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Size Selector */}
                <div>
                    <h4 className="text-xs uppercase tracking-[0.3em] text-gray-400 mb-4">
                        Size {product.unit !== 'Piece' && <span className="text-[10px] text-brand-red ml-1">({product.unit})</span>}
                    </h4>
                    <div className="flex gap-4">
                        {product.sizes?.map(size => (
                            <button
                                key={size}
                                onClick={() => setSelectedSize(size)}
                                className={`w-12 h-12 border transition-all text-sm ${selectedSize === size ? 'bg-black text-white' : 'border-gray-200 hover:border-black'}`}
                            >
                                {size}
                            </button>
                        ))}
                    </div>
                </div>

                <button
                    onClick={handleAddToCart}
                    className="w-full bg-brand-black text-white py-4 uppercase tracking-[0.2em] font-medium hover:bg-brand-red transition-colors"
                >
                    Add to Bag
                </button>
            </div>

            {/* Reviews Section */}
            <div className="max-w-7xl mx-auto px-4 py-20 border-t border-gray-100 w-full">
                <div className="grid md:grid-cols-2 gap-20">
                    {/* Reviews List */}
                    <div>
                        <h3 className="text-2xl font-bold uppercase tracking-tighter mb-10 flex items-center gap-3">
                            Customer Reviews
                            <span className="text-sm font-normal text-gray-400">({product.reviews?.length || 0})</span>
                        </h3>

                        {product.reviews?.length > 0 ? (
                            <div className="space-y-12">
                                {product.reviews.map((rev, idx) => (
                                    <div key={idx} className="space-y-4 animate-fadeInUp" style={{ animationDelay: `${idx * 100}ms` }}>
                                        <div className="flex justify-between items-start">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 bg-brand-grey rounded-full flex items-center justify-center">
                                                    <UserIcon size={20} className="text-gray-400" />
                                                </div>
                                                <div>
                                                    <p className="text-sm font-bold uppercase">{rev.username}</p>
                                                    <p className="text-[10px] text-gray-400">{new Date(rev.createdAt).toLocaleDateString()}</p>
                                                </div>
                                            </div>
                                            {renderStars(rev.rating, 14)}
                                        </div>
                                        <p className="text-sm text-gray-600 font-light leading-relaxed">
                                            {rev.comment}
                                        </p>
                                        {rev.images?.length > 0 && (
                                            <div className="flex gap-2 pt-2">
                                                {rev.images.map((img, i) => (
                                                    <img key={i} src={img} className="w-20 h-20 object-cover rounded-sm" alt="Review" />
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-20 bg-brand-grey rounded-sm border border-dashed border-gray-200">
                                <MessageSquare className="mx-auto text-gray-300 mb-4" size={32} />
                                <p className="text-sm text-gray-400 italic">No reviews yet. Be the first to share your thoughts!</p>
                            </div>
                        )}
                    </div>

                    {/* Review Call to Action */}
                    <div className="bg-brand-grey p-12 rounded-sm h-fit sticky top-32 flex flex-col items-center justify-center text-center space-y-6 border border-gray-100">
                        <MessageSquare className="text-brand-red mb-2" size={40} />
                        <h3 className="text-2xl font-bold uppercase tracking-tighter">Own this piece?</h3>
                        <p className="text-sm text-gray-500 font-light leading-relaxed max-w-xs">
                            Share your style and help others discover the perfect fit. Your feedback is precious to us.
                        </p>
                        <button
                            onClick={() => navigate(`/product/${id}/review`)}
                            className="w-full bg-black text-white py-5 uppercase tracking-[0.3em] font-bold hover:bg-brand-red transition-all shadow-lg hover:shadow-brand-red/20 active:scale-95"
                        >
                            Write a Review
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
