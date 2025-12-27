import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Camera, ChevronLeft, Send } from 'lucide-react';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';

const WriteReview = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();

    const [product, setProduct] = useState(null);
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState('');
    const [reviewImages, setReviewImages] = useState([]);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await api.get(`/products/${id}`);
                setProduct(res.data);
            } catch (err) {
                console.error(err);
                navigate(`/product/${id}`);
            }
        };
        fetchProduct();

        if (!user) {
            navigate('/login');
        }
    }, [id, user, navigate]);

    const handleReviewSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const newReview = {
                username: user.username || user.email.split('@')[0],
                rating,
                comment,
                images: reviewImages,
            };
            await api.post(`/products/${id}/reviews`, newReview);
            navigate(`/product/${id}`);
        } catch (err) {
            console.error(err);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleImageUpload = (e) => {
        const files = Array.from(e.target.files);
        const newImages = files.map(file => URL.createObjectURL(file));
        // In a real app, you would upload these to S3/Cloudinary and store the URLs
        setReviewImages([...reviewImages, ...newImages]);
    };

    if (!product) return <div className="pt-32 text-center uppercase tracking-widest text-xs">Loading...</div>;

    return (
        <div className="min-h-screen pt-32 pb-20 px-4 bg-white">
            <div className="max-w-3xl mx-auto">
                {/* Header Navigation */}
                <button
                    onClick={() => navigate(`/product/${id}`)}
                    className="flex items-center gap-2 text-gray-400 hover:text-black transition-colors mb-12 uppercase text-[10px] tracking-[0.2em] font-bold"
                >
                    <ChevronLeft size={16} />
                    Back to Product
                </button>

                <div className="grid md:grid-cols-2 gap-16 mb-20 items-center">
                    <div>
                        <h1 className="text-4xl font-bold uppercase tracking-tighter mb-4">Share Your Thoughts</h1>
                        <p className="text-gray-400 font-light leading-relaxed">
                            Your feedback helps our community and helps us redefine luxury elegance.
                            Tell us what you loved about the <span className="text-black font-medium">{product.name}</span>.
                        </p>
                    </div>
                    <div className="aspect-[3/4] overflow-hidden bg-gray-50 rounded-sm shadow-sm">
                        <img src={product.images?.[0]} className="w-full h-full object-cover" alt={product.name} />
                    </div>
                </div>

                <form onSubmit={handleReviewSubmit} className="space-y-12 animate-fadeInUp">
                    {/* Star Rating */}
                    <div className="space-y-4">
                        <label className="text-[10px] uppercase tracking-[0.3em] text-gray-400 font-bold">Overall Rating</label>
                        <div className="flex gap-3">
                            {[1, 2, 3, 4, 5].map((s) => (
                                <Star
                                    key={s}
                                    size={40}
                                    onClick={() => setRating(s)}
                                    fill={s <= rating ? "#A80000" : "none"}
                                    className={`cursor-pointer transition-all hover:scale-110 active:scale-90 ${s <= rating ? "text-brand-red" : "text-gray-200"}`}
                                />
                            ))}
                        </div>
                        <p className="text-[10px] text-brand-red font-bold uppercase tracking-wider">
                            {rating === 5 ? 'Excellent' : rating === 4 ? 'Very Good' : rating === 3 ? 'Average' : rating === 2 ? 'Fair' : 'Poor'}
                        </p>
                    </div>

                    {/* Comment */}
                    <div className="space-y-4">
                        <label className="text-[10px] uppercase tracking-[0.3em] text-gray-400 font-bold">Your Review</label>
                        <textarea
                            className="w-full bg-brand-grey border-none p-8 text-lg focus:outline-none focus:ring-1 focus:ring-brand-red/20 transition-all min-h-[200px] font-light placeholder:text-gray-300"
                            placeholder="Write your experience here..."
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            required
                        />
                    </div>

                    {/* Photo Upload */}
                    <div className="space-y-4">
                        <label className="text-[10px] uppercase tracking-[0.3em] text-gray-400 font-bold">Add Photos</label>
                        <div className="flex flex-wrap gap-6">
                            {reviewImages.map((img, i) => (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    key={i}
                                    className="relative w-24 h-24 group shadow-md"
                                >
                                    <img src={img} className="w-full h-full object-cover rounded-sm" alt="Preview" />
                                    <button
                                        type="button"
                                        onClick={() => setReviewImages(reviewImages.filter((_, idx) => idx !== i))}
                                        className="absolute -top-3 -right-3 bg-brand-red text-white rounded-full w-6 h-6 flex items-center justify-center text-xs shadow-lg hover:bg-black transition-colors"
                                    >
                                        ×
                                    </button>
                                </motion.div>
                            ))}
                            <label className="w-24 h-24 border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-300 hover:border-brand-red hover:text-brand-red transition-all rounded-sm bg-gray-50/50 cursor-pointer">
                                <Camera size={24} />
                                <span className="text-[8px] mt-2 uppercase font-bold tracking-widest">Add Photo</span>
                                <input
                                    type="file"
                                    multiple
                                    accept="image/*"
                                    className="hidden"
                                    onChange={handleImageUpload}
                                />
                            </label>
                        </div>
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full group bg-black text-white py-6 uppercase tracking-[0.3em] font-bold hover:bg-brand-red transition-all disabled:bg-gray-200 flex items-center justify-center gap-4 text-sm"
                    >
                        {isSubmitting ? 'Sending...' : (
                            <>
                                Submit Review
                                <Send size={18} className="group-hover:translate-x-2 transition-transform" />
                            </>
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default WriteReview;
