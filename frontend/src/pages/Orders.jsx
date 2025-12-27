import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Package, Truck, CheckCircle2, ChevronRight, ShoppingBag } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const res = await api.get(`/orders/user/${user.id}`);
                setOrders(res.data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
            } catch (err) {
                console.error("Error fetching orders:", err);
            } finally {
                setLoading(false);
            }
        };
        if (user) fetchOrders();
    }, [user]);

    if (loading) return (
        <div className="min-h-screen pt-32 flex items-center justify-center">
            <div className="w-8 h-8 border-2 border-brand-red border-t-transparent rounded-full animate-spin" />
        </div>
    );

    return (
        <div className="min-h-screen pt-32 pb-20 px-4 bg-white">
            <div className="max-w-5xl mx-auto">
                <header className="mb-16">
                    <h1 className="text-5xl font-black uppercase tracking-tighter mb-2">My Orders</h1>
                    <p className="text-gray-400 font-light tracking-widest uppercase text-xs">Manage and track your purchases</p>
                </header>

                {orders.length === 0 ? (
                    <div className="text-center py-32 border-2 border-dashed border-gray-100">
                        <ShoppingBag size={48} className="mx-auto text-gray-200 mb-6" />
                        <h3 className="text-xl font-bold uppercase tracking-tight mb-4">No orders yet</h3>
                        <button
                            onClick={() => navigate('/shop')}
                            className="bg-black text-white px-10 py-3 uppercase tracking-widest text-[10px] font-bold hover:bg-brand-red transition-all"
                        >
                            Start Shopping
                        </button>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {orders.map((order, idx) => (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                key={order.id}
                                className="bg-brand-grey p-8 flex flex-col md:flex-row justify-between items-center gap-8 hover:shadow-xl hover:shadow-gray-100 transition-all border border-transparent hover:border-gray-100"
                            >
                                <div className="space-y-4 text-center md:text-left">
                                    <div className="flex flex-wrap gap-4 items-center justify-center md:justify-start">
                                        <span className="text-[10px] bg-black text-white px-3 py-1 font-bold tracking-widest uppercase">
                                            Order #{order.id.slice(-8).toUpperCase()}
                                        </span>
                                        <span className={`text-[10px] px-3 py-1 font-bold tracking-widest uppercase border ${order.status === 'DELIVERED' ? 'border-green-500 text-green-500' :
                                                order.status === 'CANCELLED' ? 'border-red-500 text-red-500' :
                                                    'border-brand-red text-brand-red'
                                            }`}>
                                            {order.status}
                                        </span>
                                    </div>
                                    <div className="flex gap-8 text-[10px] uppercase tracking-widest font-bold text-gray-400">
                                        <p>Date: <span className="text-black">{new Date(order.createdAt).toLocaleDateString()}</span></p>
                                        <p>Total: <span className="text-black">₹{order.totalAmount}</span></p>
                                        <p>Items: <span className="text-black">{order.items?.length}</span></p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <button
                                        onClick={() => navigate(`/track-order/${order.id}`)}
                                        className="flex items-center gap-3 bg-white text-black border border-gray-100 px-8 py-3 uppercase tracking-widest text-[10px] font-bold hover:bg-black hover:text-white transition-all group"
                                    >
                                        Track Order
                                        <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Orders;
