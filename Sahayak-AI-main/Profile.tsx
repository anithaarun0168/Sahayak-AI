

import React, { useState, useEffect } from 'react';
import { updateProfile } from "@firebase/auth";
import { doc, updateDoc } from "firebase/firestore";
import { UserCircleIcon } from './icons.tsx';
import { auth, db } from '../services/firebase.ts';
import type { UserProfile } from '../types.ts';

interface ProfileProps {
    user: UserProfile;
}

const Profile: React.FC<ProfileProps> = ({ user }) => {
    const [displayName, setDisplayName] = useState(user.displayName || '');
    const [isEditing, setIsEditing] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        // Reset name in form if user prop changes or name is updated successfully
        setDisplayName(user.displayName || '');
    }, [user.displayName]);

    const handleUpdateProfile = async (e: React.FormEvent) => {
        e.preventDefault();
        if (user.displayName === displayName) {
            setIsEditing(false);
            return;
        }

        if (!displayName.trim()) {
            setError('Full Name cannot be empty.');
            return;
        }

        setIsLoading(true);
        setMessage('');
        setError('');

        try {
            // Update Auth profile
            if (!auth.currentUser) throw new Error("User not authenticated.");
            await updateProfile(auth.currentUser, { displayName });

            // Update Firestore document
            const userDocRef = doc(db, "users", user.uid);
            await updateDoc(userDocRef, {
                displayName: displayName
            });
            
            // The onSnapshot listener in App.tsx will automatically update the UI.
            
            setMessage('Profile updated successfully!');
            setIsEditing(false);
        } catch (err: any) {
            setError(err.message || 'Failed to update profile.');
        } finally {
            setIsLoading(false);
        }
    };


    return (
        <main className="flex-1 p-6 md:p-8 overflow-y-auto bg-gray-900 text-gray-100">
            <div className="max-w-4xl mx-auto">
                <div className="bg-gray-800 rounded-xl shadow-lg p-8">
                    {message && <p className="bg-green-900/50 text-green-300 p-3 rounded-md mb-4 text-sm" role="alert">{message}</p>}
                    {error && <p className="bg-red-900/50 text-red-300 p-3 rounded-md mb-4 text-sm" role="alert">{error}</p>}
                    
                    <form onSubmit={handleUpdateProfile} className="space-y-6">
                        {/* Personal Details Section */}
                        <div>
                            <h3 className="text-lg font-semibold text-gray-200 border-b border-gray-700 pb-2 mb-4">Personal Details</h3>
                            <div className="space-y-4">
                                <div>
                                    <label htmlFor="displayName" className="block text-sm font-medium text-gray-400">Full Name</label>
                                    <input
                                        id="displayName"
                                        type="text"
                                        value={displayName}
                                        onChange={(e) => setDisplayName(e.target.value)}
                                        readOnly={!isEditing}
                                        className={`mt-1 w-full p-3 bg-gray-900 border border-gray-700 rounded-md transition text-gray-200 ${isEditing ? 'focus:ring-2 focus:ring-blue-500 focus:border-blue-500' : 'cursor-default'}`}
                                    />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-400">Email Address</label>
                                    <input
                                        id="email"
                                        type="email"
                                        value={user.email || ''}
                                        readOnly
                                        className="mt-1 w-full p-3 bg-gray-900 border border-gray-700 rounded-md text-gray-500 cursor-not-allowed"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Official Details Section */}
                         <div>
                            <h3 className="text-lg font-semibold text-gray-200 border-b border-gray-700 pb-2 mb-4">Official Details</h3>
                            <div className="space-y-4">
                               <div>
                                    <label htmlFor="role" className="block text-sm font-medium text-gray-400">Role</label>
                                    <input
                                        id="role"
                                        type="text"
                                        value={user.role}
                                        readOnly
                                        className="mt-1 w-full p-3 bg-gray-900 border border-gray-700 rounded-md text-gray-500 cursor-not-allowed"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-end space-x-4 pt-4">
                            {isEditing ? (
                                <>
                                    <button type="button" onClick={() => { setIsEditing(false); setDisplayName(user.displayName || ''); setError(''); }} className="px-6 py-2 bg-gray-600 text-white font-bold rounded-full hover:bg-gray-700 transition-all duration-200">
                                        Cancel
                                    </button>
                                    <button type="submit" disabled={isLoading || !displayName.trim()} className="px-6 py-2 bg-blue-600 text-white font-bold rounded-full hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition-all duration-200">
                                        {isLoading ? 'Saving...' : 'Save Changes'}
                                    </button>
                                </>
                            ) : (
                                <button type="button" onClick={() => setIsEditing(true)} className="px-6 py-2 bg-blue-600 text-white font-bold rounded-full hover:bg-blue-700 transition-all duration-200">
                                    Edit Profile
                                </button>
                            )}
                        </div>
                    </form>
                </div>
            </div>
        </main>
    );
};

export default Profile;