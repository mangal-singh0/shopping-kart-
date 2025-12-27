import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { Plus, Edit, Trash2, Package } from 'lucide-react';

const SellerDashboard = () => {
    const { user } = useAuth();
    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);
    const [activeTab, setActiveTab] = useState('products'); // 'products' or 'orders'
    const [isAdding, setIsAdding] = useState(false);
    const [newProduct, setNewProduct] = useState({
        name: '',
        description: '',
        price: 0,
        category: 'men',
        images: [],
        colors: ['Black'],
        sizes: [],
        unit: 'Piece',
        inventory: 10
    });
    const [previewImages, setPreviewImages] = useState([]);

    const standardSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
    const units = ['Piece', 'MM', 'ML'];

    useEffect(() => {
        if (activeTab === 'products') fetchMyProducts();
        else fetchAllOrders();
    }, [activeTab]);

    const fetchAllOrders = async () => {
        try {
            const res = await api.get('/orders');
            setOrders(res.data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
        } catch (err) {
            console.error("Error fetching orders:", err);
        }
    };

    const fetchMyProducts = async () => {
        try {
            const res = await api.get(`/products/seller/${user.id}`);
            setProducts(res.data);
        } catch (err) {
            console.error("Error fetching products:", err);
        }
    };

    const handleImageChange = (e) => {
        const files = Array.from(e.target.files);
        const newPreviews = files.map(file => URL.createObjectURL(file));
        setPreviewImages([...previewImages, ...newPreviews]);
        setNewProduct({ ...newProduct, images: [...newProduct.images, ...newPreviews] });
    };

    const handleSizeToggle = (size) => {
        const updatedSizes = newProduct.sizes.includes(size)
            ? newProduct.sizes.filter(s => s !== size)
            : [...newProduct.sizes, size];
        setNewProduct({ ...newProduct, sizes: updatedSizes });
    };

    const handleAddProduct = async (e) => {
        e.preventDefault();
        try {
            await api.post('/products', { ...newProduct, sellerId: user.id });
            setIsAdding(false);
            setNewProduct({ name: '', description: '', price: 0, category: 'men', images: [], colors: ['Black'], sizes: [], unit: 'Piece', inventory: 10 });
            setPreviewImages([]);
            fetchMyProducts();
        } catch (err) {
            console.error("Error adding product:", err);
        }
    };

    const handleDelete = async (id) => {
        if (confirm('Delete this product?')) {
            await api.delete(`/products/${id}`);
            fetchMyProducts();
        }
    };

    const updateStatus = async (orderId, newStatus) => {
        try {
            await api.put(`/orders/${orderId}/status`, newStatus, {
                headers: { 'Content-Type': 'text/plain' }
            });
            fetchAllOrders();
        } catch (err) {
            console.error("Error updating status:", err);
        }
    };

    return (
        <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-12 border-b border-gray-100 pb-8">
                <div className="flex gap-12">
                    <button
                        onClick={() => setActiveTab('products')}
                        className={`text-4xl font-black uppercase tracking-tighter italic transition-all ${activeTab === 'products' ? 'text-black' : 'text-gray-200 hover:text-gray-400'}`}
                    >
                        Products
                    </button>
                    <button
                        onClick={() => setActiveTab('orders')}
                        className={`text-4xl font-black uppercase tracking-tighter italic transition-all ${activeTab === 'orders' ? 'text-black' : 'text-gray-200 hover:text-gray-400'}`}
                    >
                        Orders
                    </button>
                </div>
                {activeTab === 'products' && (
                    <button
                        onClick={() => setIsAdding(!isAdding)}
                        className="bg-black text-white px-6 py-2 uppercase tracking-widest text-xs flex items-center gap-2"
                    >
                        <Plus size={16} /> Add Product
                    </button>
                )}
            </div>

            {activeTab === 'products' ? (
                <>
                    {isAdding && (
                        <form onSubmit={handleAddProduct} className="bg-brand-grey p-8 mb-12 space-y-8 animate-fadeInUp">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Product Name</label>
                                    <input className="w-full p-4 border-none bg-white focus:ring-1 focus:ring-black outline-none transition-all" placeholder="Enter product name" value={newProduct.name} onChange={e => setNewProduct({ ...newProduct, name: e.target.value })} required />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Price (₹)</label>
                                    <input className="w-full p-4 border-none bg-white focus:ring-1 focus:ring-black outline-none transition-all" placeholder="0.00" type="number" value={newProduct.price} onChange={e => setNewProduct({ ...newProduct, price: parseFloat(e.target.value) })} required />
                                </div>

                                <div className="space-y-2 col-span-2">
                                    <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Direct Image Upload</label>
                                    <div className="flex flex-wrap gap-4 p-4 bg-white min-h-[120px]">
                                        {previewImages.map((img, i) => (
                                            <div key={i} className="relative w-20 h-20">
                                                <img src={img} className="w-full h-full object-cover rounded-sm" />
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setPreviewImages(previewImages.filter((_, idx) => idx !== i));
                                                        setNewProduct({ ...newProduct, images: newProduct.images.filter((_, idx) => idx !== i) });
                                                    }}
                                                    className="absolute -top-2 -right-2 bg-brand-red text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                                                >
                                                    ×
                                                </button>
                                            </div>
                                        ))}
                                        <label className="w-20 h-20 border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-300 hover:border-brand-red hover:text-brand-red cursor-pointer transition-all">
                                            <Plus size={20} />
                                            <span className="text-[8px] mt-1 font-bold">ADD</span>
                                            <input type="file" multiple accept="image/*" className="hidden" onChange={handleImageChange} />
                                        </label>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Category</label>
                                    <select className="w-full p-4 border-none bg-white focus:ring-1 focus:ring-black outline-none transition-all" value={newProduct.category} onChange={e => setNewProduct({ ...newProduct, category: e.target.value })}>
                                        <option value="men">Men</option>
                                        <option value="women">Women</option>
                                        <option value="ethnic">Ethnic</option>
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Unit Type</label>
                                    <select className="w-full p-4 border-none bg-white focus:ring-1 focus:ring-black outline-none transition-all" value={newProduct.unit} onChange={e => setNewProduct({ ...newProduct, unit: e.target.value })}>
                                        {units.map(u => <option key={u} value={u}>{u}</option>)}
                                    </select>
                                </div>

                                <div className="space-y-4 col-span-2">
                                    <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Available Sizes</label>
                                    <div className="flex flex-wrap gap-4">
                                        {standardSizes.map(size => (
                                            <button
                                                key={size}
                                                type="button"
                                                onClick={() => handleSizeToggle(size)}
                                                className={`px-6 py-2 border text-xs tracking-widest transition-all ${newProduct.sizes.includes(size) ? 'bg-black text-white border-black' : 'bg-white text-gray-400 border-gray-100 hover:border-black'}`}
                                            >
                                                {size}
                                            </button>
                                        ))}
                                        <input
                                            className="p-2 border-b border-gray-200 bg-transparent text-xs w-32 focus:outline-none focus:border-black"
                                            placeholder="Other (e.g. 500)"
                                            onKeyDown={e => {
                                                if (e.key === 'Enter') {
                                                    e.preventDefault();
                                                    if (e.target.value) {
                                                        handleSizeToggle(e.target.value);
                                                        e.target.value = '';
                                                    }
                                                }
                                            }}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2 col-span-2">
                                    <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Description</label>
                                    <textarea className="w-full p-4 border-none bg-white focus:ring-1 focus:ring-black outline-none transition-all min-h-[120px]" placeholder="Tell us about the product..." value={newProduct.description} onChange={e => setNewProduct({ ...newProduct, description: e.target.value })} />
                                </div>
                            </div>
                            <button className="w-full bg-brand-red text-white py-4 uppercase tracking-[0.3em] font-bold hover:bg-black transition-all shadow-lg active:scale-[0.98]">Save Product to Catalog</button>
                        </form>
                    )}

                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="uppercase text-xs tracking-[0.2em] border-b">
                                <tr>
                                    <th className="py-4">Product</th>
                                    <th>Category</th>
                                    <th>Price</th>
                                    <th>Stock</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody className="text-sm">
                                {products.map(p => (
                                    <tr key={p.id} className="border-b hover:bg-gray-50 transition-colors">
                                        <td className="py-4 flex items-center gap-4">
                                            <img src={p.images?.[0]} className="w-12 h-12 object-cover" />
                                            <span className="font-bold">{p.name}</span>
                                        </td>
                                        <td>{p.category}</td>
                                        <td>₹{p.price}</td>
                                        <td>{p.inventory}</td>
                                        <td className="flex gap-4">
                                            <button className="text-gray-400 hover:text-black"><Edit size={18} /></button>
                                            <button onClick={() => handleDelete(p.id)} className="text-gray-400 hover:text-brand-red"><Trash2 size={18} /></button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </>
            ) : (
                <div className="space-y-8">
                    {orders.map(order => (
                        <div key={order.id} className="bg-brand-grey p-8 rounded-sm animate-fadeInUp">
                            <div className="flex flex-col md:flex-row justify-between gap-8">
                                <div className="space-y-4">
                                    <div className="flex items-center gap-4">
                                        <h3 className="font-black uppercase tracking-tighter text-xl">Order #{order.id.slice(-8).toUpperCase()}</h3>
                                        <span className={`text-[10px] px-3 py-1 font-bold tracking-widest uppercase border ${order.status === 'DELIVERED' ? 'border-green-500 text-green-500' :
                                            order.status === 'CANCELLED' ? 'border-red-500 text-red-500' :
                                                'border-brand-red text-brand-red'
                                            }`}>
                                            {order.status}
                                        </span>
                                    </div>
                                    <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 flex flex-wrap gap-6">
                                        <p>Customer: <span className="text-black">User #{order.userId?.slice(-4)}</span></p>
                                        <p>Date: <span className="text-black">{new Date(order.createdAt).toLocaleDateString()}</span></p>
                                        <p>Total: <span className="text-black">₹{order.totalAmount}</span></p>
                                    </div>
                                    <div className="text-xs text-gray-500 leading-relaxed max-w-md">
                                        <p className="font-bold uppercase tracking-widest text-[8px] mb-1">Shipping Address</p>
                                        {order.shippingAddress}
                                    </div>
                                </div>

                                <div className="flex flex-col gap-4">
                                    <p className="text-[8px] uppercase tracking-[0.3em] font-bold text-gray-400">Update Status</p>
                                    <div className="flex flex-wrap gap-2">
                                        {['PROCESSING', 'PACKED', 'SHIPPED', 'OUT_FOR_DELIVERY', 'DELIVERED', 'CANCELLED'].map(s => (
                                            <button
                                                key={s}
                                                onClick={() => updateStatus(order.id, s)}
                                                className={`px-4 py-2 text-[10px] font-bold tracking-widest uppercase transition-all border ${order.status === s ? 'bg-black text-white border-black' : 'bg-white text-gray-400 border-gray-100 hover:border-black'}`}
                                            >
                                                {s.replace(/_/g, ' ')}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="mt-8 pt-8 border-t border-gray-200">
                                <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-4">Items Ordered</h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {order.items?.map((item, i) => (
                                        <div key={i} className="flex gap-4 items-center bg-white p-4">
                                            <div className="w-12 h-12 bg-gray-50 flex items-center justify-center">
                                                <Package className="text-gray-300" size={20} />
                                            </div>
                                            <div>
                                                <p className="text-xs font-bold uppercase truncate max-w-[150px]">{item.productName}</p>
                                                <p className="text-[10px] text-gray-400 uppercase tracking-widest">Qty: {item.quantity} × ₹{item.price}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default SellerDashboard;
