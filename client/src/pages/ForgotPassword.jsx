import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeftIcon, Mail, Sparkles } from 'lucide-react';
import api from '../configs/api'; 

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
        await api.post('/api/users/forgot-password', { email });
        setSent(true);
    } catch (err) {
        setError('Something went wrong. Please try again.');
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

        {!sent ? (
          <>
            <h1 className='text-xl font-semibold text-gray-800 mb-1'>Forgot your password?</h1>
            <p className='text-sm text-gray-500 mb-6'>
              Enter your email and we'll send you a reset link.
            </p>

            <form onSubmit={handleSubmit} className='space-y-4'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1.5'>
                  Email address
                </label>
                <div className='relative'>
                  <Mail className='absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400' />
                  <input
                    type='email'
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder='you@example.com'
                    className='w-full pl-10 pr-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all'
                  />
                </div>
              </div>

              {error && (
                <p className='text-xs text-red-500 bg-red-50 border border-red-100 rounded-lg px-3 py-2'>
                  {error}
                </p>
              )}

              <button
                type='submit'
                disabled={loading}
                className='w-full flex items-center justify-center gap-2 py-2.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-all disabled:opacity-60'
              >
                {loading ? (
                  <div className='w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin' />
                ) : (
                  <>
                    <Sparkles className='size-4' /> Send Reset Link
                  </>
                )}
              </button>
            </form>
          </>
        ) : (
          <div className='text-center space-y-3 py-4'>
            <div className='w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto'>
              <Mail className='size-6 text-green-600' />
            </div>
            <h2 className='text-lg font-semibold text-gray-800'>Check your inbox!</h2>
            <p className='text-sm text-gray-500'>
              We sent a password reset link to <span className='font-medium text-gray-700'>{email}</span>
            </p>
            <p className='text-xs text-gray-400'>
              Didn't receive it? Check your spam folder or{' '}
              <button onClick={() => setSent(false)} className='text-blue-500 hover:underline'>
                try again
              </button>
            </p>
          </div>
        )}

        <Link
          to='/login'
          className='flex items-center justify-center gap-1.5 mt-6 text-sm text-gray-400 hover:text-gray-600 transition-colors'
        >
          <ArrowLeftIcon className='size-3.5' /> Back to Login
        </Link>

      </div>
    </div>
  );
};

export default ForgotPassword;