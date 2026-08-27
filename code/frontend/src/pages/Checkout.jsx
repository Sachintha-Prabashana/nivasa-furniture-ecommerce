import React from 'react';
import { FaLock, FaCreditCard, FaPaypal, FaTruck } from 'react-icons/fa6';

export default function Checkout() {
  return (
    <div className='w-full py-12 md:py-20 bg-base-100'>
      <div className='max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12'>
        <h1 className='text-3xl md:text-4xl font-extrabold tracking-tighter text-neutral-900 mb-10' style={{ fontFamily: '"Inter", sans-serif' }}>
          Checkout
        </h1>

        <div className='flex flex-col lg:flex-row gap-12'>
          {/* Left Column - Forms */}
          <div className='flex-1 flex flex-col gap-10'>
            
            {/* Contact Info */}
            <section>
              <h2 className='text-xl font-bold text-[#4a4036] mb-4'>1. Contact Information</h2>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                <div className='form-control'>
                  <label className='label'><span className='label-text font-medium'>Email address *</span></label>
                  <input type='email' placeholder='john@example.com' className='input input-bordered focus:outline-none focus:border-[#4a4036]' />
                </div>
                <div className='form-control'>
                  <label className='label'><span className='label-text font-medium'>Phone number *</span></label>
                  <input type='tel' placeholder='+94 77 123 4567' className='input input-bordered focus:outline-none focus:border-[#4a4036]' />
                </div>
              </div>
            </section>

            {/* Shipping Address */}
            <section>
              <h2 className='text-xl font-bold text-[#4a4036] mb-4'>2. Shipping Address</h2>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                <div className='form-control'>
                  <label className='label'><span className='label-text font-medium'>First name *</span></label>
                  <input type='text' placeholder='John' className='input input-bordered focus:outline-none focus:border-[#4a4036]' />
                </div>
                <div className='form-control'>
                  <label className='label'><span className='label-text font-medium'>Last name *</span></label>
                  <input type='text' placeholder='Doe' className='input input-bordered focus:outline-none focus:border-[#4a4036]' />
                </div>
                <div className='form-control md:col-span-2'>
                  <label className='label'><span className='label-text font-medium'>Address *</span></label>
                  <input type='text' placeholder='Apartment, suite, etc.' className='input input-bordered focus:outline-none focus:border-[#4a4036]' />
                </div>
                <div className='form-control'>
                  <label className='label'><span className='label-text font-medium'>City *</span></label>
                  <input type='text' placeholder='Colombo' className='input input-bordered focus:outline-none focus:border-[#4a4036]' />
                </div>
                <div className='form-control'>
                  <label className='label'><span className='label-text font-medium'>Postal code *</span></label>
                  <input type='text' placeholder='00100' className='input input-bordered focus:outline-none focus:border-[#4a4036]' />
                </div>
              </div>
            </section>

            {/* Payment Method */}
            <section>
              <h2 className='text-xl font-bold text-[#4a4036] mb-4'>3. Payment Method</h2>
              <div className='bg-base-100 rounded-2xl p-6 flex flex-col gap-4 border border-base-300 shadow-sm'>
                <div className='flex items-center justify-between font-medium text-neutral-800 pb-4 border-b border-base-200'>
                  <label className='cursor-pointer flex items-center gap-3'>
                    <input type='radio' name='payment' className='radio radio-neutral' defaultChecked />
                    <span className='label-text font-semibold flex items-center gap-2'>
                       Credit / Debit Card
                    </span>
                  </label>
                  <FaCreditCard className='text-xl text-neutral-500' />
                </div>
                
                <div className='grid grid-cols-1 md:grid-cols-2 gap-4 py-2'>
                  <div className='form-control md:col-span-2'>
                    <label className='label'><span className='label-text font-medium'>Card number</span></label>
                    <input type='text' placeholder='0000 0000 0000 0000' className='input input-bordered focus:outline-none focus:border-[#4a4036]' />
                  </div>
                  <div className='form-control'>
                    <label className='label'><span className='label-text font-medium'>Expiration date (MM/YY)</span></label>
                    <input type='text' placeholder='MM / YY' className='input input-bordered focus:outline-none focus:border-[#4a4036]' />
                  </div>
                  <div className='form-control'>
                    <label className='label'><span className='label-text font-medium'>Security code</span></label>
                    <input type='text' placeholder='CVC' className='input input-bordered focus:outline-none focus:border-[#4a4036]' />
                  </div>
                  <div className='form-control md:col-span-2'>
                    <label className='label'><span className='label-text font-medium'>Name on card</span></label>
                    <input type='text' placeholder='John Doe' className='input input-bordered focus:outline-none focus:border-[#4a4036]' />
                  </div>
                </div>

                <div className='flex items-center justify-between font-medium text-neutral-800 py-4 border-t border-base-200'>
                  <label className='cursor-pointer flex items-center gap-3'>
                    <input type='radio' name='payment' className='radio radio-neutral' />
                    <span className='label-text font-semibold'>PayPal</span>
                  </label>
                  <FaPaypal className='text-xl text-blue-600' />
                </div>
                
                <div className='flex items-center justify-between font-medium text-neutral-800 pt-4 border-t border-base-200'>
                  <label className='cursor-pointer flex items-center gap-3'>
                    <input type='radio' name='payment' className='radio radio-neutral' />
                    <span className='label-text font-semibold'>Cash on Delivery</span>
                  </label>
                  <FaTruck className='text-xl text-green-600' />
                </div>
              </div>
            </section>

          </div>

          {/* Right Column - Order Summary */}
          <div className='w-full lg:w-[400px] xl:w-[450px] shrink-0'>
            <div className='bg-[#fcfbf9] rounded-3xl p-6 sm:p-8 sticky top-32 border border-[#e8e4dc] shadow-sm'>
              <h2 className='text-xl font-bold text-[#4a4036] mb-6'>Order Summary</h2>
              
              <div className='flex flex-col gap-6 mb-8'>
                {/* Item 1 */}
                <div className='flex gap-4'>
                  <div className='relative'>
                    <img src='https://ceylonfurniture.lk/cdn/shop/files/S-104.jpg?v=1747918164&width=300' alt='Anderson Sofa' className='w-20 h-20 object-cover rounded-xl border border-base-200 shadow-sm' />
                    <span className='absolute -top-2 -right-2 bg-neutral-800 text-white w-5 h-5 flex items-center justify-center rounded-full text-xs font-bold'>1</span>
                  </div>
                  <div className='flex-1 flex flex-col justify-center'>
                    <h4 className='font-semibold text-neutral-800'>Anderson Sofa</h4>
                    <p className='text-neutral-500 text-xs'>Natural Teak</p>
                    <span className='font-bold text-[#4a4036] mt-1'>LKR 145,000</span>
                  </div>
                </div>

                {/* Item 2 */}
                <div className='flex gap-4'>
                  <div className='relative'>
                    <img src='https://ceylonfurniture.lk/cdn/shop/files/S-117_b6b906cc-b0a2-4e57-8f16-5fabb16a1bce.jpg?v=1785140983&width=300' alt='S-117 Sofa' className='w-20 h-20 object-cover rounded-xl border border-base-200 shadow-sm' />
                    <span className='absolute -top-2 -right-2 bg-neutral-800 text-white w-5 h-5 flex items-center justify-center rounded-full text-xs font-bold'>1</span>
                  </div>
                  <div className='flex-1 flex flex-col justify-center'>
                    <h4 className='font-semibold text-neutral-800'>S-117 Sofa</h4>
                    <p className='text-neutral-500 text-xs'>White Cushion</p>
                    <span className='font-bold text-[#4a4036] mt-1'>LKR 79,900</span>
                  </div>
                </div>
              </div>

              {/* Discount Code */}
              <div className='flex gap-2 mb-8'>
                <input type='text' placeholder='Discount code' className='input input-bordered w-full focus:outline-none focus:border-[#4a4036]' />
                <button className='btn bg-neutral-200 hover:bg-neutral-300 text-neutral-800 border-none'>Apply</button>
              </div>

              <div className='flex flex-col gap-3 text-sm text-neutral-600 mb-6 border-b border-[#e8e4dc] pb-6'>
                <div className='flex justify-between'>
                  <span>Subtotal</span>
                  <span className='font-medium text-neutral-800'>LKR 224,900</span>
                </div>
                <div className='flex justify-between'>
                  <span>Shipping</span>
                  <span className='font-medium text-neutral-800'>Calculated at next step</span>
                </div>
                <div className='flex justify-between'>
                  <span>Taxes</span>
                  <span className='font-medium text-neutral-800'>LKR 0.00</span>
                </div>
              </div>

              <div className='flex justify-between items-end mb-8'>
                <span className='text-lg font-bold text-neutral-900'>Total</span>
                <span className='text-2xl font-extrabold text-[#4a4036] tracking-tight'>LKR 224,900</span>
              </div>

              <button className='btn bg-[#4a4036] hover:bg-[#2d2620] text-white w-full border-none rounded-full h-14 text-base shadow-lg hover:shadow-xl transition-all duration-300 gap-2'>
                <FaLock className='w-4 h-4' />
                Confirm Order
              </button>
              <p className='text-xs text-center text-neutral-500 mt-4 flex items-center justify-center gap-1.5'>
                <FaLock className='w-3 h-3' /> Secure Encrypted Checkout
              </p>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
