import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await login(username, password);
            navigate('/');
        } catch (err) {
            alert('Login failed');
        }
    };

    return (
        <div className="pt-32 pb-20 px-4 flex justify-center items-center min-h-screen">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-md w-full"
            >
                <h2 className="text-4xl font-bold mb-8 tracking-tighter text-center uppercase">Login</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-xs uppercase tracking-widest mb-2">Username</label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="w-full border-b border-black py-2 focus:outline-none focus:border-brand-red transition-colors"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-xs uppercase tracking-widest mb-2">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full border-b border-black py-2 focus:outline-none focus:border-brand-red transition-colors"
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-brand-black text-white py-4 uppercase tracking-[0.2em] font-medium hover:bg-brand-red transition-colors"
                    >
                        Sign In
                    </button>
                </form>
                <p className="mt-8 text-center text-sm text-gray-500">
                    New to AWADH VASTRAM? <Link to="/register" className="text-brand-black font-bold hover:text-brand-red underline">Register</Link>
                </p>
            </motion.div>
        </div>
    );
};

export default Login;
