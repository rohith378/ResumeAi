import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Lock } from 'lucide-react';
import api from '../configs/api';
import toast from 'react-hot-toast';

const ResetPassword = () => {
    const { token } = useParams();
    const navigate = useNavigate();
    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (password !== confirm) {
            toast.error('Passwords do not match');
            return;
        }
        setLoading(true);
        try {
            const { data } = await api.post(`/api/users/reset-password/${token}`, { password });
            toast.success(data.message);
            navigate('/login');
        } catch (err) {
            toast.error(err?.response?.data?.message || 'Something went wrong');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className='min-h-screen bg-gray-50 flex items-center justify-center px-4'>
            <div className='bg-white rounded-2xl shadow-sm border border-gray-200 p-8 w-full max-w-md'>

                <div className='flex items-center gap-1 mb-8'>
                    <span className='text-2xl font-bold tracking-tight text-gray-900'>resume</span>
                    <span className='w-2 h-2 rounded-full bg-green-500 mb-1'></span>
                </div>

                <h1 className='text-xl font-semibold text-gray-800 mb-1'>Set new password</h1>
                <p className='text-sm text-gray-500 mb-6'>Must be at least 8 characters.</p>

                <form onSubmit={handleSubmit} className='space-y-4'>
                    <div>
                        <label className='block text-sm font-medium text-gray-700 mb-1.5'>New Password</label>
                        <div className='relative'>
                            <Lock className='absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400' />
                            <input
                                type='password'
                                required
                                minLength={8}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder='Enter new password'
                                className='w-full pl-10 pr-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all'
                            />
                        </div>
                    </div>

                    <div>
                        <label className='block text-sm font-medium text-gray-700 mb-1.5'>Confirm Password</label>
                        <div className='relative'>
                            <Lock className='absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400' />
                            <input
                                type='password'
                                required
                                minLength={8}
                                value={confirm}
                                onChange={(e) => setConfirm(e.target.value)}
                                placeholder='Confirm new password'
                                className='w-full pl-10 pr-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all'
                            />
                        </div>
                    </div>

                    <button
                        type='submit'
                        disabled={loading}
                        className='w-full flex items-center justify-center gap-2 py-2.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-all disabled:opacity-60'
                    >
                        {loading
                            ? <div className='w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin' />
                            : 'Reset Password'
                        }
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ResetPassword;