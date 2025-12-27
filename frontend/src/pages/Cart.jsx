import { useCart as useBag } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trash2, Plus, Minus } from 'lucide-react';

const Cart = () => {
    const { cartItems, removeFromCart, updateQuantity, total } = useBag();

    return (
        <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold uppercase tracking-tighter mb-16">Your Bag</h2>

            {cartItems.length === 0 ? (
                <div className="text-center py-20 border-t border-gray-100">
                    <p className="text-gray-400 uppercase tracking-widest mb-8">Your bag is empty.</p>
                    <Link to="/shop" className="bg-black text-white px-8 py-3 uppercase tracking-widest text-xs">Start Shopping</Link>
                </div>
            ) : (
                <div className="flex flex-col lg:flex-row gap-16">
                    <div className="lg:w-2/3 space-y-8">
                        {cartItems.map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="flex gap-8 pb-8 border-b border-gray-100"
                            >
                                <div className="w-32 aspect-[3/4] bg-gray-100 overflow-hidden">
                                    <img src={item.imageUrl} className="w-full h-full object-cover grayscale" alt={item.name} />
                                </div>
                                <div className="flex-grow space-y-2">
                                    <div className="flex justify-between">
                                        <h3 className="font-bold uppercase tracking-tight">{item.name}</h3>
                                        <button onClick={() => removeFromCart(item.id, item.size, item.color)} className="text-gray-400 hover:text-brand-red">
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                    <p className="text-xs uppercase tracking-widest text-gray-400">
                                        Size: {item.size} {item.unit !== 'Piece' && `(${item.unit})`} / Color: {item.color}
                                    </p>
                                    <div className="flex items-center gap-6 mt-4">
                                        <div className="flex items-center border border-gray-200">
                                            <button onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity - 1)} className="p-2 hover:bg-gray-50"><Minus size={14} /></button>
                                            <span className="px-4 text-sm">{item.quantity}</span>
                                            <button onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity + 1)} className="p-2 hover:bg-gray-50"><Plus size={14} /></button>
                                        </div>
                                        <p className="font-medium">₹{item.price * item.quantity}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <div className="lg:w-1/3">
                        <div className="bg-brand-grey p-8 space-y-6">
                            <h4 className="text-xl font-bold uppercase tracking-tight italic">Order Summary</h4>
                            <div className="space-y-4 text-sm text-gray-600">
                                <div className="flex justify-between"><span>Subtotal</span><span>₹{total}</span></div>
                                <div className="flex justify-between"><span>Shipping</span><span>Calculated at checkout</span></div>
                            </div>
                            <div className="border-t border-gray-200 pt-6">
                                <div className="flex justify-between text-lg font-bold"><span>Total</span><span>₹{total}</span></div>
                            </div>
                            <Link to="/checkout" className="block text-center bg-black text-white py-4 uppercase tracking-[0.2em] font-medium hover:bg-brand-red transition-colors">
                                Proceed to Checkout
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Cart;
