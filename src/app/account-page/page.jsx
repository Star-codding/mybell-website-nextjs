'use client';
import Link from 'next/link';
import React, { useState, useEffect } from 'react';
import { FaBars, FaTimes, FaChevronDown, FaChevronUp } from 'react-icons/fa';

export default function Page() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('account');

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const toggleSection = (section) => {
    setActiveSection(activeSection === section ? null : section);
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
          >
            {isSidebarOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
          <h1 className="text-xl font-bold">My Account</h1>
          <div className="w-8"></div> {/* For balance */}
        </div>
      </div>

      <div className="container mx-auto w-full flex-grow max-w-[1200px] lg:flex lg:flex-row lg:py-10">
        {/* Sidebar */}
        <div className={`fixed inset-y-0 left-0 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 transition-transform duration-300 ease-in-out lg:static lg:flex-shrink-0 w-72 bg-white shadow-lg lg:shadow-none z-20 sidebar`}>
          <div className="h-full overflow-y-auto">
            <div className="border-b p-4">
              <div className="flex items-center">
                <img
                  width="40px"
                  height="40px"
                  className="rounded-full object-cover"
                  src="https://tailwind-ecommerce-demo.vercel.app/avatar-photo.6fdd5b6a.png"
                  alt="User avatar"
                />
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
                    <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    <span>Manage Account</span>
                  </div>
                  {activeSection === 'account' ? <FaChevronUp className="w-4 h-4" /> : <FaChevronDown className="w-4 h-4" />}
                </button>
                {activeSection === 'account' && (
                  <div className="pl-11 mt-1 space-y-2">
                    <Link href="/profile-info" className="block px-3 py-2 text-sm text-gray-700 hover:text-yellow-400">Profile information</Link>
                    <Link href="/manage-address" className="block px-3 py-2 text-sm text-gray-700 hover:text-yellow-400">Manage Addresses</Link>
                    <Link href="/change-pass" className="block px-3 py-2 text-sm text-gray-700 hover:text-yellow-400">Change password</Link>
                  </div>
                )}
              </div>

              <Link href="/my-order-his" className="flex items-center p-3 rounded-lg hover:bg-gray-100">
                <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                <span>My Order History</span>
              </Link>

              <Link href="/payment-method" className="flex items-center p-3 rounded-lg hover:bg-gray-100">
                <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
                <span>Payment Methods</span>
              </Link>

              <Link href="/my-wish" className="flex items-center p-3 rounded-lg hover:bg-gray-100">
                <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                <span>My Wishlist</span>
              </Link>

              <button className="flex items-center w-full p-3 rounded-lg hover:bg-gray-100 text-left">
                <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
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
          ></div>
        )}

        {/* Main Content */}
        <div className="w-full px-4 py-6 lg:pl-8">
          <h1 className="text-2xl font-bold mb-6 hidden lg:block">Account Overview</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="w-full">
              <div className="border rounded-lg py-5 shadow-sm hover:shadow-md transition-shadow duration-200 h-full">
                <div className="flex justify-between px-4 pb-5">
                  <p className="font-bold">Personal Profile</p>
                  <a
                    className="text-sm text-violet-900"
                    href="profile-information.html"
                  >Edit</a>
                </div>

                <div className="px-4 space-y-2">
                  <p className="font-medium">Sarah Johnson</p>
                  <p className="text-gray-600 text-sm">sarah@yandex.com</p>
                  <p className="text-gray-600 text-sm">20371</p>
                  <p className="text-gray-600 text-sm">1223 3432 3344 0082</p>
                </div>
              </div>
            </div>

            <div className="w-full">
              <div className="border rounded-lg py-5 shadow-sm hover:shadow-md transition-shadow duration-200 h-full">
                <div className="flex justify-between px-4 pb-5">
                  <p className="font-bold">Shipping Address</p>
                  <a className="text-sm text-violet-900" href="manage-address.html"
                  >Edit</a
                >
                </div>

                <div className="px-4 space-y-2">
                  <p className="font-medium">Sarah Johnson</p>
                  <p className="text-gray-600 text-sm">Belgrade, Serbia</p>
                  <p className="text-gray-600 text-sm">20371</p>
                  <p className="text-gray-600 text-sm">1223 3432 3344 0082</p>
                </div>
              </div>
            </div>

            <div className="w-full">
              <div className="border rounded-lg py-5 shadow-sm hover:shadow-md transition-shadow duration-200 h-full">
                <div className="flex justify-between px-4 pb-5">
                  <p className="font-bold">Billing Address</p>
                  <a className="text-sm text-violet-900" href="#">Edit</a>
                </div>

                <div className="px-4 space-y-2">
                  <p className="font-medium">Sarah Johnson</p>
                  <p className="text-gray-600 text-sm">Belgrade, Serbia</p>
                  <p className="text-gray-600 text-sm">20371</p>
                  <p className="text-gray-600 text-sm">1223 3432 3344 0082</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
