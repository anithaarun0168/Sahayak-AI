import React, { useState } from 'react';
import { sendPasswordResetEmail } from "@firebase/auth";
import { auth } from '../services/firebase.ts';
import { SparklesIcon } from './icons.tsx';

interface ForgotPasswordProps {
  onSwitchView: (view: 'login') => void;
}

const ForgotPassword: React.FC<ForgotPasswordProps> = ({ onSwitchView }) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setMessage(null);
    try {
      await sendPasswordResetEmail(auth, email);
      setMessage("Password reset email sent! Please check your inbox.");
    } catch (err: any) {
      setError(err.message || 'Failed to send password reset email.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col justify-center items-center p-4">
      <div className="max-w-md w-full mx-auto">
        <div className="flex justify-center items-center mb-6">
          <SparklesIcon className="h-10 w-10 text-blue-400" />
          <h1 className="text-4xl font-bold text-white ml-3">SahayakAI</h1>
        </div>
        <div className="bg-gray-800 p-8 rounded-xl shadow-2xl">
          <h2 className="text-2xl font-bold text-center text-white mb-2">Reset Password</h2>
          <p className="text-center text-sm text-gray-400 mb-6">Enter your email to receive a reset link.</p>
          
          {error && <p className="bg-red-900/50 text-red-300 p-3 rounded-md mb-4 text-sm">{error}</p>}
          {message && <p className="bg-green-900/50 text-green-300 p-3 rounded-md mb-4 text-sm">{message}</p>}

          <form onSubmit={handleResetPassword} className="space-y-6">
            <div>
              <label htmlFor="email-forgot" className="text-sm font-medium text-gray-300 block mb-2">Email Address</label>
              <input
                id="email-forgot"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-3 bg-gray-900 border border-gray-700 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition text-gray-200"
                placeholder="you@example.com"
                required
              />
            </div>
            <div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-full shadow-sm text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                {isLoading ? 'Sending...' : 'Send Reset Link'}
              </button>
            </div>
          </form>
          <p className="text-center text-sm text-gray-400 mt-6">
            Remembered your password?{' '}
            <button onClick={() => onSwitchView('login')} className="font-medium text-blue-400 hover:underline">
              Sign in
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;