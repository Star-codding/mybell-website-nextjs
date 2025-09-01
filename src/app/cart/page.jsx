"use client";
import React from 'react';
import Image from 'next/image';

export default function CartPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-3 py-6 sm:px-4 md:px-6 lg:px-8">
        <h1 className="mb-6 text-2xl font-bold text-gray-900 sm:mb-8 sm:text-3xl md:mb-10 md:text-4xl">
          Your Shopping Cart
        </h1>
        <div className="flex flex-col gap-6 md:gap-8 lg:flex-row">
          {/* Cart Items */}
          <div className="w-full space-y-4 lg:w-2/3">
            {/* Cart Item */}
            <div className="w-full overflow-hidden rounded-lg bg-white shadow-sm">
              <div className="flex flex-col p-3 sm:flex-row sm:p-4">
                <div className="relative h-32 w-full flex-shrink-0 overflow-hidden rounded-lg bg-gray-100 sm:h-24 sm:w-24 md:h-28 md:w-28">
                  <Image
                    src="/images/bedroom.png"
                    alt="Italian Bed with luxurious design"
                    fill
                    className="object-cover transition-transform duration-200 hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 7rem, 8rem"
                    priority
                  />
                </div>
                <div className="w-full sm:ml-4 sm:flex sm:flex-1 sm:flex-col sm:justify-between">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 sm:text-xl">Italian Bed</h3>
                      <p className="mt-1 text-sm text-gray-500">Luxury Collection</p>
                    </div>
                    <button className="rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        className="h-5 w-5"
                        aria-label="More options"
                      >
                        <path d="M10 3a1.5 1.5 0 110 3 1.5 1.5 0 010-3zM10 8.5a1.5 1.5 0 110 3 1.5 1.5 0 010-3zM11.5 15.5a1.5 1.5 0 10-3 0 1.5 1.5 0 003 0z" />
                      </svg>
                    </button>
                  </div>
                  <p className="text-sm text-gray-400">Size: XL</p>
                  <p className="py-3 text-xl font-bold text-violet-900">$320</p>
                  <div className="mt-2 flex w-full items-center justify-between">
                    <div className="flex items-center justify-center">
                      <button
                        className="flex h-8 w-8 cursor-pointer items-center justify-center border duration-100 hover:bg-neutral-100 focus:ring-2 focus:ring-gray-500 active:ring-2 active:ring-gray-500"
                      >
                        &minus;
                      </button>
                      <div
                        className="flex h-8 w-8 cursor-text items-center justify-center border-t border-b active:ring-gray-500"
                      >
                        1
                      </div>
                      <button
                        className="flex h-8 w-8 cursor-pointer items-center justify-center border duration-100 hover:bg-neutral-100 focus:ring-2 focus:ring-gray-500 active:ring-2 active:ring-gray-500"
                      >
                        &#43;
                      </button>
                    </div>

                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      className="m-0 h-5 w-5 cursor-pointer"
                    >
                      <path
                        fill-rule="evenodd"
                        d="M8.75 1A2.75 2.75 0 006 3.75v.443c-.795.077-1.584.176-2.365.298a.75.75 0 10.23 1.482l.149-.022.841 10.518A2.75 2.75 0 007.596 19h4.807a2.75 2.75 0 002.742-2.53l.841-10.52.149.023a.75.75 0 00.23-1.482A41.03 41.03 0 0014 4.193V3.75A2.75 2.75 0 0011.25 1h-2.5zM10 4c.84 0 1.673.025 2.5.075V3.75c0-.69-.56-1.25-1.25-1.25h-2.5c-.69 0-1.25.56-1.25 1.25v.325C8.327 4.025 9.16 4 10 4zM8.58 7.72a.75.75 0 00-1.5.06l.3 7.5a.75.75 0 101.5-.06l-.3-7.5zm4.34.06a.75.75 0 10-1.5-.06l-.3 7.5a.75.75 0 101.5.06l.3-7.5z"
                        clip-rule="evenodd"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Cart Item */}
            <div className="w-full overflow-hidden rounded-lg bg-white shadow-sm">
              <div className="flex flex-col p-3 sm:flex-row sm:p-4">
                <div className="relative mb-3 h-40 w-full flex-shrink-0 sm:mb-0 sm:h-24 sm:w-24 md:h-28 md:w-28">
                  <Image
                    src="/images/product-chair.png"
                    alt="GUYER CHAIR with luxurious design"
                    fill
                    className="rounded-lg object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 7rem, 8rem"
                    priority
                  />
                </div>
                <div className="w-full sm:ml-4 sm:flex sm:flex-1 sm:flex-col sm:justify-between">
                  <div className="flex items-center justify-between">
                    <p className="text-xl font-bold">GUYER CHAIR</p>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      className="h-5 w-5"
                    >
                      <path
                        d="M10 3a1.5 1.5 0 110 3 1.5 1.5 0 010-3zM10 8.5a1.5 1.5 0 110 3 1.5 1.5 0 010-3zM11.5 15.5a1.5 1.5 0 10-3 0 1.5 1.5 0 003 0z"
                      />
                    </svg>
                  </div>
                  <p className="text-sm text-gray-400">Size: XL</p>
                  <p className="py-3 text-xl font-bold text-violet-900">$320</p>
                  <div className="mt-2 flex w-full items-center justify-between">
                    <div className="flex items-center justify-center">
                      <button
                        className="flex h-8 w-8 cursor-pointer items-center justify-center border duration-100 hover:bg-neutral-100 focus:ring-2 focus:ring-gray-500 active:ring-2 active:ring-gray-500"
                      >
                        &minus;
                      </button>
                      <div
                        className="flex h-8 w-8 cursor-text items-center justify-center border-t border-b active:ring-gray-500"
                      >
                        1
                      </div>
                      <button
                        className="flex h-8 w-8 cursor-pointer items-center justify-center border duration-100 hover:bg-neutral-100 focus:ring-2 focus:ring-gray-500 active:ring-2 active:ring-gray-500"
                      >
                        &#43;
                      </button>
                    </div>

                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      className="m-0 h-5 w-5 cursor-pointer"
                    >
                      <path
                        fill-rule="evenodd"
                        d="M8.75 1A2.75 2.75 0 006 3.75v.443c-.795.077-1.584.176-2.365.298a.75.75 0 10.23 1.482l.149-.022.841 10.518A2.75 2.75 0 007.596 19h4.807a2.75 2.75 0 002.742-2.53l.841-10.52.149.023a.75.75 0 00.23-1.482A41.03 41.03 0 0014 4.193V3.75A2.75 2.75 0 0011.25 1h-2.5zM10 4c.84 0 1.673.025 2.5.075V3.75c0-.69-.56-1.25-1.25-1.25h-2.5c-.69 0-1.25.56-1.25 1.25v.325C8.327 4.025 9.16 4 10 4zM8.58 7.72a.75.75 0 00-1.5.06l.3 7.5a.75.75 0 101.5-.06l-.3-7.5zm4.34.06a.75.75 0 10-1.5-.06l-.3 7.5a.75.75 0 101.5.06l.3-7.5z"
                        clip-rule="evenodd"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Cart Item */}
            <div className="w-full overflow-hidden rounded-lg bg-white shadow-sm">
              <div className="flex flex-col p-3 sm:flex-row sm:p-4">
                <div className="relative mb-3 h-40 w-full flex-shrink-0 sm:mb-0 sm:h-24 sm:w-24 md:h-28 md:w-28">
                  <Image
                    src="/images/outdoors.png"
                    alt="OUTDOOR CHAIR with luxurious design"
                    fill
                    className="rounded-lg object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 7rem, 8rem"
                    priority
                  />
                </div>
                <div className="w-full sm:ml-4 sm:flex sm:flex-1 sm:flex-col sm:justify-between">
                  <div className="flex items-center justify-between">
                    <p className="text-xl font-bold">OUTDOOR CHAIR</p>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      className="h-5 w-5"
                    >
                      <path
                        d="M10 3a1.5 1.5 0 110 3 1.5 1.5 0 010-3zM10 8.5a1.5 1.5 0 110 3 1.5 1.5 0 010-3zM11.5 15.5a1.5 1.5 0 10-3 0 1.5 1.5 0 003 0z"
                      />
                    </svg>
                  </div>
                  <p className="text-sm text-gray-400">Size: XL</p>
                  <p className="py-3 text-xl font-bold text-violet-900">$320</p>
                  <div className="mt-2 flex w-full items-center justify-between">
                    <div className="flex items-center justify-center">
                      <button
                        className="flex h-8 w-8 cursor-pointer items-center justify-center border duration-100 hover:bg-neutral-100 focus:ring-2 focus:ring-gray-500 active:ring-2 active:ring-gray-500"
                      >
                        &minus;
                      </button>
                      <div
                        className="flex h-8 w-8 cursor-text items-center justify-center border-t border-b active:ring-gray-500"
                      >
                        1
                      </div>
                      <button
                        className="flex h-8 w-8 cursor-pointer items-center justify-center border duration-100 hover:bg-neutral-100 focus:ring-2 focus:ring-gray-500 active:ring-2 active:ring-gray-500"
                      >
                        &#43;
                      </button>
                    </div>

                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      className="m-0 h-5 w-5 cursor-pointer"
                    >
                      <path
                        fill-rule="evenodd"
                        d="M8.75 1A2.75 2.75 0 006 3.75v.443c-.795.077-1.584.176-2.365.298a.75.75 0 10.23 1.482l.149-.022.841 10.518A2.75 2.75 0 007.596 19h4.807a2.75 2.75 0 002.742-2.53l.841-10.52.149.023a.75.75 0 00.23-1.482A41.03 41.03 0 0014 4.193V3.75A2.75 2.75 0 0011.25 1h-2.5zM10 4c.84 0 1.673.025 2.5.075V3.75c0-.69-.56-1.25-1.25-1.25h-2.5c-.69 0-1.25.56-1.25 1.25v.325C8.327 4.025 9.16 4 10 4zM8.58 7.72a.75.75 0 00-1.5.06l.3 7.5a.75.75 0 101.5-.06l-.3-7.5zm4.34.06a.75.75 0 10-1.5-.06l-.3 7.5a.75.75 0 101.5.06l.3-7.5z"
                        clip-rule="evenodd"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Cart Item */}
            <div className="w-full overflow-hidden rounded-lg bg-white shadow-sm">
              <div className="flex flex-col p-3 sm:flex-row sm:p-4">
                <div className="relative mb-3 h-40 w-full flex-shrink-0 sm:mb-0 sm:h-24 sm:w-24 md:h-28 md:w-28">
                  <Image
                    src="/images/matrass.png"
                    alt="MATRASS COMFORT &plus; with luxurious design"
                    fill
                    className="rounded-lg object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 7rem, 8rem"
                    priority
                  />
                </div>
                <div className="w-full sm:ml-4 sm:flex sm:flex-1 sm:flex-col sm:justify-between">
                  <div className="flex items-center justify-between">
                    <p className="text-xl font-bold">MATRASS COMFORT &plus;</p>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      className="h-5 w-5"
                    >
                      <path
                        d="M10 3a1.5 1.5 0 110 3 1.5 1.5 0 010-3zM10 8.5a1.5 1.5 0 110 3 1.5 1.5 0 010-3zM11.5 15.5a1.5 1.5 0 10-3 0 1.5 1.5 0 003 0z"
                      />
                    </svg>
                  </div>
                  <p className="text-sm text-gray-400">Size: XL</p>
                  <p className="py-3 text-xl font-bold text-violet-900">$320</p>
                  <div className="mt-2 flex w-full items-center justify-between">
                    <div className="flex items-center justify-center">
                      <button
                        className="flex h-8 w-8 cursor-pointer items-center justify-center border duration-100 hover:bg-neutral-100 focus:ring-2 focus:ring-gray-500 active:ring-2 active:ring-gray-500"
                      >
                        &minus;
                      </button>
                      <div
                        className="flex h-8 w-8 cursor-text items-center justify-center border-t border-b active:ring-gray-500"
                      >
                        1
                      </div>
                      <button
                        className="flex h-8 w-8 cursor-pointer items-center justify-center border duration-100 hover:bg-neutral-100 focus:ring-2 focus:ring-gray-500 active:ring-2 active:ring-gray-500"
                      >
                        &#43;
                      </button>
                    </div>

                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      className="m-0 h-5 w-5 cursor-pointer"
                    >
                      <path
                        fill-rule="evenodd"
                        d="M8.75 1A2.75 2.75 0 006 3.75v.443c-.795.077-1.584.176-2.365.298a.75.75 0 10.23 1.482l.149-.022.841 10.518A2.75 2.75 0 007.596 19h4.807a2.75 2.75 0 002.742-2.53l.841-10.52.149.023a.75.75 0 00.23-1.482A41.03 41.03 0 0014 4.193V3.75A2.75 2.75 0 0011.25 1h-2.5zM10 4c.84 0 1.673.025 2.5.075V3.75c0-.69-.56-1.25-1.25-1.25h-2.5c-.69 0-1.25.56-1.25 1.25v.325C8.327 4.025 9.16 4 10 4zM8.58 7.72a.75.75 0 00-1.5.06l.3 7.5a.75.75 0 101.5-.06l-.3-7.5zm4.34.06a.75.75 0 10-1.5-.06l-.3 7.5a.75.75 0 101.5.06l.3-7.5z"
                        clip-rule="evenodd"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>


          {/* Order Summary */}
          <div className="mt-6 w-full lg:sticky lg:top-6 lg:mt-0 lg:w-1/3 lg:self-start">
            <div className="rounded-lg bg-white p-5 shadow-sm sm:p-6">
              <h2 className="mb-5 text-xl font-bold text-gray-900">Order Summary</h2>

              {/* Order Details */}
              <div className="space-y-4">
                <div className="flex justify-between text-sm sm:text-base">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium">$1,280.00</span>
                </div>
                <div className="flex justify-between text-sm sm:text-base">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-medium text-green-600">Free</span>
                </div>
                <div className="flex justify-between text-sm sm:text-base">
                  <span className="text-gray-600">Tax</span>
                  <span className="font-medium">$0.00</span>
                </div>

                {/* Total */}
                <div className="border-t border-gray-200 pt-4">
                  <div className="flex items-center justify-between">
                    <span className="text-base font-bold text-gray-900">Total</span>
                    <span className="text-xl font-bold text-violet-900">$1,280.00</span>
                  </div>
                </div>
              </div>

              {/* Checkout Button */}
              <div className="mt-6 space-y-4">
                <button
                  className="w-full rounded-lg bg-violet-900 px-6 py-3.5 text-base font-medium text-white transition-colors hover:bg-violet-800 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2"
                  aria-label="Proceed to checkout"
                >
                  Proceed to Checkout
                </button>
                <div className="text-center text-sm text-gray-500">
                  or{' '}
                  <a
                    href="/"
                    className="font-medium text-violet-900 hover:text-violet-800 hover:underline"
                  >
                    Continue Shopping
                  </a>
                </div>
              </div>

              {/* Payment Methods */}
              <div className="mt-8 border-t border-gray-100 pt-6">
                <p className="mb-4 text-sm font-medium text-gray-500">We accept</p>
                <div className="flex flex-wrap items-center gap-3">
                  {['visa', 'mastercard', 'paypal', 'apple-pay', 'google-pay'].map((method) => (
                    <div
                      key={method}
                      className="flex h-8 w-12 items-center justify-center rounded-md border border-gray-200 bg-gray-50 p-1.5"
                    >
                      <span className="text-xs font-medium text-gray-500">{method.split('-')[0]}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
