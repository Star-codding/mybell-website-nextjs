'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { FaBars, FaTimes, FaChevronDown, FaChevronUp, FaUser, FaSignOutAlt, FaHome, FaShoppingBag, FaHeart, FaMapMarkerAlt, FaCreditCard, FaCog, FaCamera } from 'react-icons/fa';

export default function ProfileInfoPage() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('profile');
    const [formData, setFormData] = useState({
        firstName: 'Sarah',
        lastName: 'Johnson',
        email: 'sarah@example.com',
        phone: '+1 (555) 123-4567',
        bio: 'CEO, MayBell Inc.',
    });

    const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen);
    };

    const toggleSection = (section) => {
        setActiveSection(activeSection === section ? null : section);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission
        console.log('Form submitted:', formData);
    };

    // Close sidebar when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (isSidebarOpen && !event.target.closest('.sidebar')) {
                setIsSidebarOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isSidebarOpen]);

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Mobile Header */}
            <div className="lg:hidden bg-white shadow-sm sticky top-0 z-10">
                <div className="container mx-auto px-4 py-3 flex justify-between items-center">
                    <button 
                        onClick={toggleSidebar}
                        className="p-2 rounded-md text-gray-700 hover:bg-gray-100"
                        aria-label="Toggle menu"
                    >
                        {isSidebarOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
                    </button>
                    <h1 className="text-xl font-bold">My Profile</h1>
                    <div className="w-8"></div> {/* For balance */}
                </div>
            </div>

            <div className="container mx-auto w-full flex-grow max-w-[1200px] lg:flex lg:flex-row lg:py-10">
                {/* Sidebar - Matches account page sidebar */}
                <div className={`fixed inset-y-0 left-0 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 transition-transform duration-300 ease-in-out lg:static lg:flex-shrink-0 w-72 bg-white shadow-lg lg:shadow-none z-20 sidebar`}>
                    <div className="h-full overflow-y-auto">
                        <div className="border-b p-4">
                            <div className="flex items-center">
                                <div className="relative">
                                    <img
                                        width="40px"
                                        height="40px"
                                        className="rounded-full object-cover"
                                        src="https://tailwind-ecommerce-demo.vercel.app/avatar-photo.6fdd5b6a.png"
                                        alt="User avatar"
                                    />
                                </div>
                                <div className="ml-4">
                                    <p className="font-medium text-gray-500">Hello,</p>
                                    <p className="font-bold">Sarah Johnson</p>
                                </div>
                            </div>
                        </div>
                        
                        <nav className="p-2">
                            <div className="mb-2">
                                <button 
                                    onClick={() => toggleSection('account')}
                                    className="flex items-center justify-between w-full p-3 rounded-lg hover:bg-gray-100 text-left"
                                >
                                    <div className="flex items-center">
                                        <FaUser className="w-5 h-5 mr-3 text-gray-500" />
                                        <span>My Account</span>
                                    </div>
                                    {activeSection === 'account' ? 
                                        <FaChevronUp className="w-4 h-4 text-gray-400" /> : 
                                        <FaChevronDown className="w-4 h-4 text-gray-400" />
                                    }
                                </button>
                                
                                {activeSection === 'account' && (
                                    <div className="pl-11 mt-1 space-y-2">
                                        <Link 
                                            href="/profile-info" 
                                            className="block px-3 py-2 text-sm text-amber-600 hover:text-amber-700"
                                        >
                                            My Profile
                                        </Link>
                                        <Link 
                                            href="/change-pass" 
                                            className="block px-3 py-2 text-sm text-gray-700 hover:text-amber-500"
                                        >
                                            Change Password
                                        </Link>
                                    </div>
                                )}
                            </div>

                            <Link 
                                href="/my-order-his" 
                                className="flex items-center p-3 rounded-lg hover:bg-gray-100"
                            >
                                <FaShoppingBag className="w-5 h-5 mr-3 text-gray-500" />
                                <span>My Orders</span>
                            </Link>
                            
                            <Link 
                                href="/my-wish" 
                                className="flex items-center p-3 rounded-lg hover:bg-gray-100"
                            >
                                <FaHeart className="w-5 h-5 mr-3 text-gray-500" />
                                <span>My Wishlist</span>
                            </Link>
                            
                            <Link 
                                href="/manage-address" 
                                className="flex items-center p-3 rounded-lg hover:bg-gray-100"
                            >
                                <FaMapMarkerAlt className="w-5 h-5 mr-3 text-gray-500" />
                                <span>Manage Addresses</span>
                            </Link>
                            
                            <Link 
                                href="/payment-method" 
                                className="flex items-center p-3 rounded-lg hover:bg-gray-100"
                            >
                                <FaCreditCard className="w-5 h-5 mr-3 text-gray-500" />
                                <span>Payment Methods</span>
                            </Link>
                            
                            <button 
                                className="w-full flex items-center p-3 rounded-lg hover:bg-gray-100 text-left"
                                onClick={() => console.log('Logout')}
                            >
                                <FaSignOutAlt className="w-5 h-5 mr-3 text-gray-500" />
                                <span>Log Out</span>
                            </button>
                        </nav>
                    </div>
                </div>
                
                {/* Overlay for mobile when sidebar is open */}
                {isSidebarOpen && (
                    <div 
                        className="fixed inset-0 bg-black bg-opacity-50 z-10 lg:hidden"
                        onClick={() => setIsSidebarOpen(false)}
                        aria-hidden="true"
                    />
                )}
                
                {/* Main Content */}
                <div className="w-full px-4 py-6 lg:pl-8">
                    <h1 className="text-2xl font-bold mb-6 hidden lg:block">Profile Information</h1>
                    
                    <div className="space-y-6">
                        {/* Profile Picture Section */}
                        <div className="bg-white p-6 rounded-xl shadow-sm">
                            <h2 className="text-lg font-semibold text-gray-800 mb-6">Profile Picture</h2>
                            <div className="flex flex-col sm:flex-row items-center gap-6">
                                <div className="relative">
                                    <img
                                        className="h-32 w-32 rounded-full object-cover border-4 border-amber-100"
                                        src="https://tailwind-ecommerce-demo.vercel.app/avatar-photo.6fdd5b6a.png"
                                        alt="Sarah Johnson"
                                    />
                                    <button 
                                        className="absolute bottom-0 right-0 bg-amber-400 text-white p-2 rounded-full hover:bg-amber-500 transition-colors shadow-md"
                                        onClick={() => document.getElementById('profile-picture').click()}
                                        aria-label="Change profile picture"
                                    >
                                        <FaCamera size={14} />
                                    </button>
                                    <input
                                        id="profile-picture"
                                        type="file"
                                        className="hidden"
                                        accept="image/*"
                                        onChange={(e) => {
                                            const file = e.target.files[0];
                                            if (file) {
                                                console.log('File selected:', file.name);
                                            }
                                        }}
                                    />
                                </div>
                                <div className="w-full sm:w-auto mt-4 sm:mt-0">
                                    <label className="block">
                                        <span className="sr-only">Choose profile photo</span>
                                        <input
                                            type="file"
                                            className="block w-full text-sm text-gray-500
                                                file:mr-4 file:py-2 file:px-4
                                                file:rounded-md file:border-0
                                                file:text-sm file:font-semibold
                                                file:bg-amber-50 file:text-amber-700
                                                hover:file:bg-amber-100
                                                focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2
                                                transition-colors cursor-pointer"
                                            accept="image/png, image/jpeg, image/gif"
                                        />
                                    </label>
                                    <p className="mt-2 text-sm text-gray-500">
                                        JPG, GIF or PNG. Max size of 2MB
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Profile Information Form */}
                        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm">
                            <h2 className="text-lg font-semibold text-gray-800 mb-6">Personal Information</h2>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label 
                                        htmlFor="firstName" 
                                        className="block text-sm font-medium text-gray-700 mb-1.5"
                                    >
                                        First Name <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        id="firstName"
                                        name="firstName"
                                        type="text"
                                        value={formData.firstName}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-400 focus:border-amber-400 outline-none transition-colors"
                                        placeholder="Enter your first name"
                                        required
                                    />
                                </div>

                                <div>
                                    <label 
                                        htmlFor="lastName" 
                                        className="block text-sm font-medium text-gray-700 mb-1.5"
                                    >
                                        Last Name <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        id="lastName"
                                        name="lastName"
                                        type="text"
                                        value={formData.lastName}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-400 focus:border-amber-400 outline-none transition-colors"
                                        placeholder="Enter your last name"
                                        required
                                    />
                                </div>

                                <div>
                                    <label 
                                        htmlFor="email" 
                                        className="block text-sm font-medium text-gray-700 mb-1.5"
                                    >
                                        Email Address <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-400 focus:border-amber-400 outline-none transition-colors bg-gray-50"
                                        placeholder="your.email@example.com"
                                        disabled
                                    />
                                    <p className="mt-1 text-xs text-gray-500">Email cannot be changed</p>
                                </div>

                                <div>
                                    <label 
                                        htmlFor="phone" 
                                        className="block text-sm font-medium text-gray-700 mb-1.5"
                                    >
                                        Phone Number
                                    </label>
                                    <input
                                        id="phone"
                                        name="phone"
                                        type="tel"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-400 focus:border-amber-400 outline-none transition-colors"
                                        placeholder="+1 (___) ___-____"
                                    />
                                </div>
                            </div>

                            <div className="mt-6">
                                <label 
                                    htmlFor="bio" 
                                    className="block text-sm font-medium text-gray-700 mb-1.5"
                                >
                                    Bio
                                </label>
                                <textarea
                                    id="bio"
                                    name="bio"
                                    rows="4"
                                    value={formData.bio}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-400 focus:border-amber-400 outline-none transition-colors resize-none"
                                    placeholder="Tell us about yourself..."
                                    maxLength="200"
                                />
                                <p className="mt-1 text-xs text-gray-500">
                                    A short bio about yourself (max 200 characters)
                                </p>
                            </div>

                            <div className="mt-8 pt-6 border-t border-gray-100 flex flex-col sm:flex-row justify-end space-y-3 sm:space-y-0 sm:space-x-3">
                                <button
                                    type="button"
                                    className="px-6 py-2.5 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-400 transition-colors"
                                    onClick={() => {
                                        setFormData({
                                            firstName: 'Sarah',
                                            lastName: 'Johnson',
                                            email: 'sarah@example.com',
                                            phone: '+1 (555) 123-4567',
                                            bio: 'CEO, MayBell Inc.',
                                        });
                                    }}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-6 py-2.5 bg-amber-400 rounded-lg text-white font-medium hover:bg-amber-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-400 transition-colors"
                                >
                                    Save Changes
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
