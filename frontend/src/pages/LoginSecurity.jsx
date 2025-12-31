import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const LoginSecurity = () => {
    const { user, updateProfile } = useAuth();
    const navigate = useNavigate();
    const [editing, setEditing] = useState(null); // 'name', 'email', 'password'
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        password: '',
        confirmPassword: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleEdit = (field) => {
        setEditing(field);
        setFormData({
            name: user?.name || '',
            email: user?.email || '',
            password: '',
            confirmPassword: ''
        });
        setError('');
        setSuccess('');
    };

    const handleCancel = () => {
        setEditing(null);
        setError('');
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSave = async () => {
        setError('');
        setSuccess('');
        try {
            const updates = {};
            if (editing === 'name') updates.name = formData.name;
            if (editing === 'email') updates.email = formData.email;
            if (editing === 'password') {
                if (formData.password !== formData.confirmPassword) {
                    setError("Passwords do not match");
                    return;
                }
                if (formData.password.length < 6) {
                    setError("Password must be at least 6 characters");
                    return;
                }
                updates.password = formData.password;
            }

            await updateProfile(updates);
            setSuccess(`${editing.charAt(0).toUpperCase() + editing.slice(1)} updated successfully!`);
            setEditing(null);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to update profile');
        }
    };

    return (
        <div className="bg-gray-50 min-h-screen py-10 px-4 font-sans">
            <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-sm border border-gray-200">
                <h1 className="text-2xl font-bold text-gray-800 mb-6">Login & Security</h1>

                {success && <div className="mb-4 p-3 bg-green-100 text-green-700 rounded-lg">{success}</div>}
                {error && <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg">{error}</div>}

                <div className="space-y-6">
                    {/* Name Section */}
                    <div className="border-b pb-6">
                        <div className="flex justify-between items-start">
                            <div className="flex-1">
                                <div className="font-bold text-gray-700 mb-1">Name</div>
                                {editing === 'name' ? (
                                    <div className="mt-2">
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-snapshop-yellow focus:border-transparent"
                                        />
                                        <div className="mt-3 flex gap-2">
                                            <button onClick={handleSave} className="bg-snapshop-yellow hover:bg-snapshop-orange text-white px-4 py-1.5 rounded-lg text-sm font-bold transition-colors">Save</button>
                                            <button onClick={handleCancel} className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-1.5 rounded-lg text-sm font-bold transition-colors">Cancel</button>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="text-gray-600">{user?.name || 'User'}</div>
                                )}
                            </div>
                            {editing !== 'name' && (
                                <button onClick={() => handleEdit('name')} className="bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg text-sm font-bold transition-colors text-gray-700">Edit</button>
                            )}
                        </div>
                    </div>

                    {/* Email Section */}
                    <div className="border-b pb-6">
                        <div className="flex justify-between items-start">
                            <div className="flex-1">
                                <div className="font-bold text-gray-700 mb-1">Email</div>
                                {editing === 'email' ? (
                                    <div className="mt-2">
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-snapshop-yellow focus:border-transparent"
                                        />
                                        <div className="mt-3 flex gap-2">
                                            <button onClick={handleSave} className="bg-snapshop-yellow hover:bg-snapshop-orange text-white px-4 py-1.5 rounded-lg text-sm font-bold transition-colors">Save</button>
                                            <button onClick={handleCancel} className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-1.5 rounded-lg text-sm font-bold transition-colors">Cancel</button>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="text-gray-600">{user?.email || 'user@example.com'}</div>
                                )}
                            </div>
                            {editing !== 'email' && (
                                <button onClick={() => handleEdit('email')} className="bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg text-sm font-bold transition-colors text-gray-700">Edit</button>
                            )}
                        </div>
                    </div>

                    {/* Password Section */}
                    <div className="border-b pb-6">
                        <div className="flex justify-between items-start">
                            <div className="flex-1">
                                <div className="font-bold text-gray-700 mb-1">Password</div>
                                {editing === 'password' ? (
                                    <div className="mt-2 space-y-3">
                                        <div>
                                            <label className="text-xs text-gray-500 mb-1 block">New Password</label>
                                            <div className="relative">
                                                <input
                                                    type={showPassword ? "text" : "password"}
                                                    name="password"
                                                    value={formData.password}
                                                    onChange={handleChange}
                                                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-snapshop-yellow focus:border-transparent"
                                                    placeholder="At least 6 characters"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => setShowPassword(!showPassword)}
                                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 text-sm font-medium"
                                                >
                                                    {showPassword ? "Hide" : "Show"}
                                                </button>
                                            </div>
                                        </div>
                                        <div>
                                            <label className="text-xs text-gray-500 mb-1 block">Re-enter Password</label>
                                            <input
                                                type="password"
                                                name="confirmPassword"
                                                value={formData.confirmPassword}
                                                onChange={handleChange}
                                                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-snapshop-yellow focus:border-transparent"
                                            />
                                        </div>
                                        <div className="mt-3 flex gap-2">
                                            <button onClick={handleSave} className="bg-snapshop-yellow hover:bg-snapshop-orange text-white px-4 py-1.5 rounded-lg text-sm font-bold transition-colors">Save</button>
                                            <button onClick={handleCancel} className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-1.5 rounded-lg text-sm font-bold transition-colors">Cancel</button>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="text-gray-600">********</div>
                                )}
                            </div>
                            {editing !== 'password' && (
                                <button onClick={() => handleEdit('password')} className="bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg text-sm font-bold transition-colors text-gray-700">Edit</button>
                            )}
                        </div>
                    </div>
                </div>
                <button onClick={() => navigate('/account')} className="mt-8 w-full bg-snapshop-yellow hover:bg-snapshop-orange text-white font-bold py-3 rounded-lg transition-colors shadow-md">
                    Done
                </button>
            </div>
        </div>
    );
};
export default LoginSecurity;
