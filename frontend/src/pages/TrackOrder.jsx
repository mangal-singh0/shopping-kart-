import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Clock,
    Package,
    Truck,
    MapPin,
    CheckCircle2,
    ChevronLeft,
    Info,
    Calendar,
    Box
} from 'lucide-react';
import api from '../utils/api';

const TrackOrder = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrder = async () => {
            try {
                const res = await api.get(`/orders/${id}`);
                setOrder(res.data);
            } catch (err) {
                console.error("Error fetching order:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchOrder();
    }, [id]);

    if (loading) return (
        <div className="min-h-screen pt-32 flex items-center justify-center">
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-8 h-8 border-2 border-brand-red border-t-transparent rounded-full"
            />
        </div>
    );

    if (!order) return <div className="pt-32 text-center font-bold uppercase tracking-[0.2em]">Order not found</div>;

    const statusIcons = {
        PENDING: <Clock className="w-6 h-6" />,
        PROCESSING: <Box className="w-6 h-6" />,
        PACKED: <Package className="w-6 h-6" />,
        SHIPPED: <Truck className="w-6 h-6" />,
        OUT_FOR_DELIVERY: <MapPin className="w-6 h-6" />,
        DELIVERED: <CheckCircle2 className="w-6 h-6" />,
        CANCELLED: <Info className="w-6 h-6" />
    };

    const statusColors = {
        PENDING: "bg-orange-500",
        PROCESSING: "bg-blue-300",
        PACKED: "bg-blue-600",
        SHIPPED: "bg-purple-500",
        OUT_FOR_DELIVERY: "bg-yellow-500",
        DELIVERED: "bg-green-500",
        CANCELLED: "bg-red-500"
    };

    const steps = [
        { status: "PENDING", label: "Confirmed" },
        { status: "PROCESSING", label: "Processing" },
        { status: "PACKED", label: "Packed" },
        { status: "SHIPPED", label: "Shipped" },
        { status: "OUT_FOR_DELIVERY", label: "On the way" },
        { status: "DELIVERED", label: "Delivered" }
    ];

    return (
        <div className="min-h-screen pt-32 pb-20 px-4 bg-white">
            <div className="max-w-4xl mx-auto">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-gray-400 hover:text-black transition-colors mb-12 uppercase text-[10px] tracking-[0.2em] font-bold"
                >
                    <ChevronLeft size={16} />
                    Back
                </button>

                <div className="mb-16">
                    <h1 className="text-4xl font-black uppercase tracking-tighter mb-4">Track Your Order</h1>
                    <div className="flex flex-wrap gap-8 text-[10px] uppercase tracking-widest font-bold text-gray-400">
                        <p>ID: <span className="text-black">{order.id}</span></p>
                        {order.trackingId && <p>Tracking: <span className="text-brand-red">{order.trackingId}</span></p>}
                        <p>Placed: <span className="text-black">{new Date(order.createdAt).toLocaleDateString()}</span></p>
                        <p>Est. Delivery: <span className="text-brand-red">{new Date(order.estimatedDeliveryDate).toLocaleDateString()}</span></p>
                    </div>
                </div>

                <div className="grid md:grid-cols-3 gap-16">
                    {/* Timeline */}
                    <div className="md:col-span-2 space-y-12 relative">
                        {/* Connecting Line */}
                        <div className="absolute left-[19px] top-2 bottom-2 w-0.5 bg-gray-100 -z-10" />

                        <AnimatePresence>
                            {order.trackingHistory?.slice().reverse().map((step, idx) => (
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    key={idx}
                                    className="flex gap-8 items-start group"
                                >
                                    <div className={`p-2 rounded-full ${order.status === step.status ? statusColors[step.status] + ' text-white scale-110 shadow-lg' : 'bg-gray-100 text-gray-400'} transition-all duration-500`}>
                                        {statusIcons[step.status] || <Package className="w-6 h-6" />}
                                        {order.status === step.status && (
                                            <motion.div
                                                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                                                transition={{ duration: 2, repeat: Infinity }}
                                                className="absolute inset-0 rounded-full bg-inherit -z-10"
                                            />
                                        )}
                                    </div>
                                    <div className="flex-grow pb-8 border-b border-gray-50 group-last:border-none">
                                        <div className="flex justify-between items-center mb-2">
                                            <h3 className={`text-sm font-bold uppercase tracking-wider ${order.status === step.status ? 'text-black' : 'text-gray-400'}`}>
                                                {step.status.replace(/_/g, ' ')}
                                            </h3>
                                            <span className="text-[10px] text-gray-400">
                                                {new Date(step.timestamp).toLocaleString([], { hour: '2-digit', minute: '2-digit', day: '2-digit', month: 'short' })}
                                            </span>
                                        </div>
                                        <p className="text-sm text-gray-500 font-light leading-relaxed">
                                            {step.description}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>

                    {/* Order Summary Card */}
                    <div className="space-y-8">
                        <div className="bg-brand-grey p-8 rounded-sm">
                            <h4 className="text-xs uppercase tracking-[0.3em] font-bold mb-6">Delivery Address</h4>
                            <div className="flex gap-4 text-gray-600">
                                <MapPin size={18} className="text-brand-red flex-shrink-0" />
                                <p className="text-sm font-light leading-relaxed">
                                    {order.shippingAddress}
                                </p>
                            </div>
                        </div>

                        <div className="bg-brand-grey p-8 rounded-sm">
                            <h4 className="text-xs uppercase tracking-[0.3em] font-bold mb-6">Items ({order.items?.length})</h4>
                            <div className="space-y-4">
                                {order.items?.map((item, idx) => (
                                    <div key={idx} className="flex justify-between items-center text-sm">
                                        <p className="font-light truncate pr-4">{item.productName}</p>
                                        <p className="font-bold whitespace-nowrap">x{item.quantity}</p>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-8 pt-6 border-t border-gray-200">
                                <div className="flex justify-between text-lg font-black uppercase tracking-tighter">
                                    <span>Total</span>
                                    <span>₹{order.totalAmount}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TrackOrder;
