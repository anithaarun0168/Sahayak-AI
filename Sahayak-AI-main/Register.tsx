

import React, { useState } from 'react';
import { createUserWithEmailAndPassword, updateProfile } from "@firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from '../services/firebase.ts';
import { SparklesIcon, EyeIcon, EyeSlashIcon } from './icons.tsx';

interface RegisterProps {
  onSwitchView: (view: 'login') => void;
}

const isPasswordStrong = (password: string): boolean => {
    const strongPasswordRegex = new RegExp(
        "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$"
    );
    return strongPasswordRegex.test(password);
};

const Register: React.FC<RegisterProps> = ({ onSwitchView }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('Teacher');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);


  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!fullName.trim()) {
        setError("Please enter your full name.");
        return;
    }
    
    if (!isPasswordStrong(password)) {
        setError("Password is not strong enough. Please see the requirements below.");
        return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setIsLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Update Firebase Auth profile
      await updateProfile(user, {
        displayName: fullName,
      });

      // Determine user role. Default to Admin for specific email.
      const userRole = email.toLowerCase() === 'laggalarakesh8@gmail.com' ? 'Admin' : role;

      // Create a user document in Firestore
      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        displayName: fullName,
        email: email,
        role: userRole,
        createdAt: new Date()
      });

    } catch (err: any) {
      setError(err.message || 'Failed to create an account. Please try again.');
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
          <h2 className="text-2xl font-bold text-center text-white mb-6">Create an Account</h2>
          {error && <p className="bg-red-900/50 text-red-300 p-3 rounded-md mb-4 text-sm">{error}</p>}
          <form onSubmit={handleRegister} className="space-y-4">
             <div>
              <label htmlFor="full-name" className="text-sm font-medium text-gray-300 block mb-2">Full Name</label>
              <input
                id="full-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full p-3 bg-gray-900 border border-gray-700 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition text-gray-200"
                placeholder="e.g., Jane Doe"
                required
              />
            </div>
             <div>
                <label htmlFor="role" className="text-sm font-medium text-gray-300 block mb-2">I am a</label>
                <select
                    id="role"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full p-3 bg-gray-900 border border-gray-700 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition text-gray-200"
                    required
                >
                    <option value="Teacher">Teacher</option>
                    <option value="Student">Student</option>
                </select>
            </div>
            <div>
              <label htmlFor="email-reg" className="text-sm font-medium text-gray-300 block mb-2">Email Address</label>
              <input
                id="email-reg"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-3 bg-gray-900 border border-gray-700 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition text-gray-200"
                placeholder="you@example.com"
                required
              />
            </div>
            <div>
              <label htmlFor="password-reg" className="text-sm font-medium text-gray-300 block mb-2">Password</label>
              <div className="relative">
                <input
                  id="password-reg"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full p-3 pr-10 bg-gray-900 border border-gray-700 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition text-gray-200"
                  placeholder="••••••••"
                  required
                  aria-describedby="password-requirements"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-white"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeSlashIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
                </button>
              </div>
              <p id="password-requirements" className="text-xs text-gray-400 mt-2">
                Must be at least 8 characters, and include an uppercase letter, a lowercase letter, a number, and a special symbol (@$!%*?&).
              </p>
            </div>
             <div>
              <label htmlFor="confirm-password-reg" className="text-sm font-medium text-gray-300 block mb-2">Confirm Password</label>
              <div className="relative">
                <input
                  id="confirm-password-reg"
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full p-3 pr-10 bg-gray-900 border border-gray-700 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition text-gray-200"
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-white"
                  aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                >
                  {showConfirmPassword ? <EyeSlashIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
                </button>
              </div>
            </div>
            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-full shadow-sm text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all"
              >
                {isLoading ? 'Creating account...' : 'Sign Up'}
              </button>
            </div>
          </form>
          <p className="text-center text-sm text-gray-400 mt-6">
            Already have an account?{' '}
            <button onClick={() => onSwitchView('login')} className="font-medium text-blue-400 hover:underline">
              Sign in
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
