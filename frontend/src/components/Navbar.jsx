import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { ShoppingBag, User, LogOut, LayoutDashboard, Package } from 'lucide-react';

const Navbar = () => {
    const { user, logout, isAdmin, isSeller } = useAuth();
    const { cartItems } = useCart();

    return (
        <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20 items-center">
                    <div className="flex-shrink-0 flex items-center gap-8">
                        <Link to="/" className="flex items-center">
                            <img src="/logo.jpg" alt="AWADH VASTRAM" className="h-12 w-auto object-contain" />
                        </Link>
                        <div className="hidden md:flex gap-6 text-sm font-medium tracking-widest uppercase">
                            <Link to="/shop" className="hover:text-brand-red premium-transition">Shop</Link>
                            <Link to="/shop?cat=men" className="hover:text-brand-red premium-transition">Men</Link>
                            <Link to="/shop?cat=women" className="hover:text-brand-red premium-transition">Women</Link>
                            <Link to="/shop?cat=ethnic" className="hover:text-brand-red premium-transition">Ethnic</Link>
                            <Link to="/about" className="hover:text-brand-red premium-transition">About</Link>
                        </div>
                    </div>

                    <div className="flex items-center gap-6">
                        <Link to="/orders" className="p-2 hover:text-brand-red">
                            <Package size={20} />
                        </Link>

                        <Link to="/cart" className="relative p-2">
                            <ShoppingBag size={20} />
                            <span className="absolute top-0 right-0 h-4 w-4 bg-brand-red text-white text-[10px] flex items-center justify-center rounded-full">{cartItems.length}</span>
                        </Link>

                        {user ? (
                            <div className="flex items-center gap-4">
                                {isSeller && (
                                    <Link to="/seller/dashboard" className="p-2 hover:text-brand-red">
                                        <LayoutDashboard size={20} />
                                    </Link>
                                )}
                                {isAdmin && (
                                    <Link to="/admin/dashboard" className="p-2 hover:text-brand-red">
                                        <User size={20} className="text-brand-red" />
                                    </Link>
                                )}
                                <button onClick={logout} className="p-2 hover:text-brand-red">
                                    <LogOut size={20} />
                                </button>
                            </div>
                        ) : (
                            <Link to="/login" className="p-2 hover:text-brand-red">
                                <User size={20} />
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
