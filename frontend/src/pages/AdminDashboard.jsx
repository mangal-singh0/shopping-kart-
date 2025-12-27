import { useState, useEffect } from 'react';
import api from '../utils/api';
import { UserCog, ShieldCheck, Trash2 } from 'lucide-react';

const AdminDashboard = () => {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        const res = await api.get('/admin/users');
        setUsers(res.data);
    };

    const promoteToSeller = async (id) => {
        await api.put(`/admin/users/${id}/role`, 'seller');
        fetchUsers();
    };

    return (
        <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold uppercase tracking-tighter italic mb-12">Admin Console</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                <div className="bg-black text-white p-8">
                    <p className="text-xs uppercase tracking-[0.3em] mb-2 opacity-60">Total Users</p>
                    <p className="text-4xl font-black">{users.length}</p>
                </div>
                <div className="bg-brand-red text-white p-8">
                    <p className="text-xs uppercase tracking-[0.3em] mb-2 opacity-60">Total Sales (Dummy)</p>
                    <p className="text-4xl font-black">₹ 1,24,500</p>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left bg-white border">
                    <thead className="uppercase text-[10px] tracking-[0.3em] bg-gray-50 border-b">
                        <tr>
                            <th className="p-4">Username</th>
                            <th>Email</th>
                            <th>Roles</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody className="text-sm">
                        {users.map(u => (
                            <tr key={u.id} className="border-b">
                                <td className="p-4 font-medium">{u.username || 'N/A'}</td>
                                <td>{u.email}</td>
                                <td className="flex gap-2 p-4">
                                    {u.roles?.map(r => (
                                        <span key={r.id} className="text-[10px] bg-gray-100 px-2 py-1 rounded text-gray-600 uppercase">
                                            {r.name?.replace('ROLE_', '')}
                                        </span>
                                    ))}
                                </td>
                                <td>
                                    <div className="flex gap-4">
                                        {!u.roles?.some(r => r.name === 'ROLE_SELLER' || r.name === 'ROLE_ADMIN') && (
                                            <button
                                                onClick={() => promoteToSeller(u.id)}
                                                className="text-brand-black hover:text-brand-red flex items-center gap-1 text-xs uppercase font-bold"
                                            >
                                                <ShieldCheck size={14} /> Promote to Seller
                                            </button>
                                        )}
                                        <button className="text-gray-300 hover:text-brand-red"><Trash2 size={16} /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminDashboard;
