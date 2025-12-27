import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';

const Checkout = () => {
    const { cartItems, total, clearCart } = useCart();
    const { user } = useAuth();
    const [address, setAddress] = useState('');
    const navigate = useNavigate();

    const handlePlaceOrder = async () => {
        if (!address) return alert('Please enter shipping address');

        try {
            const order = {
                userId: user.id,
                items: cartItems.map(item => ({
                    productId: item.id,
                    productName: item.name,
                    quantity: item.quantity,
                    price: item.price
                })),
                totalAmount: total,
                shippingAddress: address
            };

            await api.post('/orders', order);
            alert('Order placed successfully! This is a dummy system.');
            clearCart();
            navigate('/');
        } catch (err) {
            alert('Error placing order');
        }
    };

    return (
        <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
            <div className="space-y-8">
                <h2 className="text-4xl font-bold uppercase tracking-tighter">Shipping Details</h2>
                <div className="space-y-6">
                    <div>
                        <label className="block text-xs uppercase tracking-widest mb-2">Full Name</label>
                        <input type="text" className="w-full border-b border-black py-2 bg-transparent" defaultValue={user?.username} />
                    </div>
                    <div>
                        <label className="block text-xs uppercase tracking-widest mb-2">Shipping Address</label>
                        <textarea
                            className="w-full border border-gray-200 p-4 min-h-[150px] focus:outline-none focus:border-black"
                            placeholder="House No, Street, Landmark, City, State, PIN"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            <div className="space-y-8">
                <h2 className="text-4xl font-bold uppercase tracking-tighter">Summary</h2>
                <div className="bg-brand-grey p-8 space-y-4">
                    {cartItems.map((item, idx) => (
                        <div key={idx} className="flex justify-between text-sm uppercase tracking-tight">
                            <span>{item.name} x {item.quantity}</span>
                            <span className="font-bold">₹{item.price * item.quantity}</span>
                        </div>
                    ))}
                    <div className="flex justify-between pt-4 border-t border-gray-200 text-xl font-bold uppercase italic">
                        <span>Total</span>
                        <span className="text-brand-red">₹{total}</span>
                    </div>
                    <button
                        onClick={handlePlaceOrder}
                        className="w-full bg-brand-black text-white py-4 uppercase tracking-[0.2em] font-medium hover:bg-brand-red transition-colors"
                    >
                        Pay & Place Order
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
