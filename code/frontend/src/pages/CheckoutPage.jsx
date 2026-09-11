import React from 'react';
import { FaLock, FaCreditCard, FaPaypal, FaTruck } from 'react-icons/fa6';
import { useForm } from 'react-hook-form';
import { useCreateOrder } from '../hooks/useOrders';
import { useCurrentUser } from '../hooks/useAuth';
import { useCartStore } from '../stores/cart.store';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { PATHS } from '@/routes/routePaths';

export default function Checkout() {
  const navigate = useNavigate();
  const currentUser = useCurrentUser();
  const createOrderMutation = useCreateOrder();
  const isSubmitting = createOrderMutation.isPending;
  const { items: cartItems, cartTotal, clearCart } = useCartStore();

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: {
      email: currentUser?.email || '',
      phone: '',
      firstName: '',
      lastName: '',
      address: '',
      city: '',
      postalCode: '',
      paymentMethod: 'Cash on Delivery'
    }
  });

  const subTotal = cartTotal;
  const shippingFee = 0; // Calculated at next step
  const grandTotal = subTotal + shippingFee;

  const onSubmit = (data) => {
    // If user is not logged in, we use 'anonymous' or force login.
    const customerId = currentUser?.uid || 'anonymous-user';

    const orderData = {
      customerId,
      customerDetails: {
        id: customerId,
        name: `${data.firstName} ${data.lastName}`,
        email: data.email,
        phone: data.phone,
        address: `${data.address}, ${data.city} ${data.postalCode}`
      },
      items: cartItems,
      paymentMethod: data.paymentMethod,
      subTotal,
      grandTotal,
      status: 'PENDING'
    };

    createOrderMutation.mutate(orderData, {
      onSuccess: (orderId) => {
        clearCart();
        toast.success('Order placed successfully!');
        // Pass order details to success page
        navigate(PATHS.CHECKOUT_SUCCESS, { 
          state: { 
            orderId, 
            email: data.email 
          } 
        });
      },
      onError: (err) => {
        toast.error(err.message || 'Failed to place order');
      }
    });
  };

  return (
    <div className='w-full py-12 md:py-20 bg-base-100'>
      <div className='max-w-350 mx-auto px-4 sm:px-8 lg:px-12'>
        <h1 className='text-3xl md:text-4xl font-extrabold tracking-tighter text-neutral-900 mb-10' style={{ fontFamily: '"Inter", sans-serif' }}>
          Checkout
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col lg:flex-row gap-12'>
          {/* Left Column - Forms */}
          <div className='flex-1 flex flex-col gap-10'>
            
            {/* Contact Info */}
            <section>
              <h2 className='text-xl font-bold text-[#4a4036] mb-6'>1. Contact Information</h2>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5'>
                <div className='flex flex-col gap-1.5'>
                  <label className='text-sm font-semibold text-neutral-700'>Email address <span className='text-red-500'>*</span></label>
                  <input
                    type='email'
                    {...register('email', { required: 'Email is required' })}
                    placeholder='john@example.com'
                    className={`w-full h-12 px-4 rounded-lg border bg-white text-sm text-neutral-800 placeholder:text-neutral-400 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#4a4036]/20 focus:border-[#4a4036] ${errors.email ? 'border-red-400' : 'border-[#d6d0c8]'}`}
                  />
                  {errors.email && <span className='text-xs text-red-500'>{errors.email.message || 'Required'}</span>}
                </div>
                <div className='flex flex-col gap-1.5'>
                  <label className='text-sm font-semibold text-neutral-700'>Phone number <span className='text-red-500'>*</span></label>
                  <input
                    type='tel'
                    {...register('phone', { required: 'Phone number is required' })}
                    placeholder='+94 77 123 4567'
                    className={`w-full h-12 px-4 rounded-lg border bg-white text-sm text-neutral-800 placeholder:text-neutral-400 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#4a4036]/20 focus:border-[#4a4036] ${errors.phone ? 'border-red-400' : 'border-[#d6d0c8]'}`}
                  />
                  {errors.phone && <span className='text-xs text-red-500'>{errors.phone.message || 'Required'}</span>}
                </div>
              </div>
            </section>

            {/* Shipping Address */}
            <section>
              <h2 className='text-xl font-bold text-[#4a4036] mb-6'>2. Shipping Address</h2>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5'>
                <div className='flex flex-col gap-1.5'>
                  <label className='text-sm font-semibold text-neutral-700'>First name <span className='text-red-500'>*</span></label>
                  <input
                    type='text'
                    {...register('firstName', { required: 'First name is required' })}
                    placeholder='John'
                    className={`w-full h-12 px-4 rounded-lg border bg-white text-sm text-neutral-800 placeholder:text-neutral-400 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#4a4036]/20 focus:border-[#4a4036] ${errors.firstName ? 'border-red-400' : 'border-[#d6d0c8]'}`}
                  />
                  {errors.firstName && <span className='text-xs text-red-500'>{errors.firstName.message || 'Required'}</span>}
                </div>
                <div className='flex flex-col gap-1.5'>
                  <label className='text-sm font-semibold text-neutral-700'>Last name <span className='text-red-500'>*</span></label>
                  <input
                    type='text'
                    {...register('lastName', { required: 'Last name is required' })}
                    placeholder='Doe'
                    className={`w-full h-12 px-4 rounded-lg border bg-white text-sm text-neutral-800 placeholder:text-neutral-400 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#4a4036]/20 focus:border-[#4a4036] ${errors.lastName ? 'border-red-400' : 'border-[#d6d0c8]'}`}
                  />
                  {errors.lastName && <span className='text-xs text-red-500'>{errors.lastName.message || 'Required'}</span>}
                </div>
                <div className='flex flex-col gap-1.5 md:col-span-2'>
                  <label className='text-sm font-semibold text-neutral-700'>Address <span className='text-red-500'>*</span></label>
                  <input
                    type='text'
                    {...register('address', { required: 'Address is required' })}
                    placeholder='Apartment, suite, etc.'
                    className={`w-full h-12 px-4 rounded-lg border bg-white text-sm text-neutral-800 placeholder:text-neutral-400 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#4a4036]/20 focus:border-[#4a4036] ${errors.address ? 'border-red-400' : 'border-[#d6d0c8]'}`}
                  />
                  {errors.address && <span className='text-xs text-red-500'>{errors.address.message || 'Required'}</span>}
                </div>
                <div className='flex flex-col gap-1.5'>
                  <label className='text-sm font-semibold text-neutral-700'>City <span className='text-red-500'>*</span></label>
                  <input
                    type='text'
                    {...register('city', { required: 'City is required' })}
                    placeholder='Colombo'
                    className={`w-full h-12 px-4 rounded-lg border bg-white text-sm text-neutral-800 placeholder:text-neutral-400 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#4a4036]/20 focus:border-[#4a4036] ${errors.city ? 'border-red-400' : 'border-[#d6d0c8]'}`}
                  />
                  {errors.city && <span className='text-xs text-red-500'>{errors.city.message || 'Required'}</span>}
                </div>
                <div className='flex flex-col gap-1.5'>
                  <label className='text-sm font-semibold text-neutral-700'>Postal code <span className='text-red-500'>*</span></label>
                  <input
                    type='text'
                    {...register('postalCode', { required: 'Postal code is required' })}
                    placeholder='00100'
                    className={`w-full h-12 px-4 rounded-lg border bg-white text-sm text-neutral-800 placeholder:text-neutral-400 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#4a4036]/20 focus:border-[#4a4036] ${errors.postalCode ? 'border-red-400' : 'border-[#d6d0c8]'}`}
                  />
                  {errors.postalCode && <span className='text-xs text-red-500'>{errors.postalCode.message || 'Required'}</span>}
                </div>
              </div>
            </section>

            {/* Payment Method */}
            <section>
              <h2 className='text-xl font-bold text-[#4a4036] mb-6'>3. Payment Method</h2>
              <div className='flex flex-col gap-3'>
                <label className='flex items-center gap-4 p-4 border border-[#d6d0c8] rounded-xl cursor-pointer hover:border-[#4a4036]/40 hover:bg-[#fdfcfb] transition-all duration-200'>
                  <input type='radio' value="Credit Card" {...register('paymentMethod')} className='radio radio-sm border-[#4a4036] checked:bg-[#4a4036]' />
                  <div className='flex-1'>
                    <span className='font-bold text-neutral-800 block'>Credit Card</span>
                  </div>
                  <div className='flex gap-2 text-neutral-400'>
                    <FaCreditCard className='w-6 h-6' />
                  </div>
                </label>
                
                <label className='flex items-center gap-4 p-4 border border-[#d6d0c8] rounded-xl cursor-pointer hover:border-[#4a4036]/40 hover:bg-[#fdfcfb] transition-all duration-200'>
                  <input type='radio' value="Cash on Delivery" {...register('paymentMethod')} className='radio radio-sm border-[#4a4036] checked:bg-[#4a4036]' />
                  <div className='flex-1'>
                    <span className='font-bold text-neutral-800 block'>Cash on Delivery (COD)</span>
                    <span className='text-xs text-neutral-500 mt-1 block'>Pay in cash upon delivery.</span>
                  </div>
                  <FaTruck className='w-6 h-6 text-neutral-400' />
                </label>

                <label className='flex items-center gap-4 p-4 border border-[#d6d0c8] rounded-xl cursor-pointer hover:border-[#4a4036]/40 hover:bg-[#fdfcfb] transition-all duration-200'>
                  <input type='radio' value="PayPal" {...register('paymentMethod')} className='radio radio-sm border-[#4a4036] checked:bg-[#4a4036]' />
                  <div className='flex-1'>
                    <span className='font-bold text-neutral-800 block'>PayPal</span>
                  </div>
                  <FaPaypal className='w-6 h-6 text-[#003087]' />
                </label>
              </div>
            </section>
          </div>

          {/* Right Column - Order Summary */}
          <div className='lg:w-96 w-full shrink-0'>
            <div className='bg-[#fbfaf9] p-8 rounded-3xl border border-[#e8e4dc] sticky top-8 shadow-sm'>
              <div className='flex items-center justify-between mb-6'>
                <h2 className='text-xl font-bold text-[#4a4036]'>Order Summary</h2>
                <label 
                  htmlFor='drawer-cart'
                  className='text-sm text-[#aa815b] hover:text-[#4a4036] cursor-pointer underline underline-offset-4 transition-colors font-medium'
                >
                  Change Items
                </label>
              </div>

              {/* Items List */}
              <div className='flex flex-col gap-6 mb-8 border-b border-[#e8e4dc] pb-8'>
                {cartItems.length === 0 ? (
                  <div className="text-center text-neutral-500 py-4">Your cart is empty</div>
                ) : (
                  cartItems.map((item, idx) => (
                    <div key={idx} className='flex gap-4'>
                      <div className='relative shrink-0'>
                        {/* Using placeholder image if item.image is missing */}
                        <img src={item.image || 'https://via.placeholder.com/300?text=Product'} alt={item.name} className='w-20 h-20 object-cover rounded-xl border border-base-200 shadow-sm' />
                      </div>
                      <div className='flex-1 flex flex-col justify-center'>
                        <h4 className='font-semibold text-neutral-800'>{item.name}</h4>
                        <p className='text-xs text-neutral-500 mt-0.5'>Qty: {item.quantity}</p>
                        <span className='font-bold text-[#4a4036] mt-1'>LKR {item.priceAtPurchase.toLocaleString()}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Discount Code */}
              <div className='flex gap-2 mb-8'>
                <input type='text' placeholder='Discount code' className='w-full h-12 px-4 rounded-lg border border-[#d6d0c8] bg-white text-sm text-neutral-800 placeholder:text-neutral-400 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#4a4036]/20 focus:border-[#4a4036]' />
                <button type='button' className='btn bg-neutral-200 hover:bg-neutral-300 text-neutral-800 border-none shrink-0'>Apply</button>
              </div>

              <div className='flex flex-col gap-3 text-sm text-neutral-600 mb-6 border-b border-[#e8e4dc] pb-6'>
                <div className='flex justify-between'>
                  <span>Subtotal</span>
                  <span className='font-medium text-neutral-800'>LKR {subTotal.toLocaleString()}</span>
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
                <span className='text-2xl font-extrabold text-[#4a4036] tracking-tight'>LKR {grandTotal.toLocaleString()}</span>
              </div>

              <button disabled={isSubmitting || cartItems.length === 0} type='submit' className='btn bg-[#4a4036] hover:bg-[#2d2620] text-white w-full border-none rounded-full h-14 text-base shadow-lg hover:shadow-xl transition-all duration-300 gap-2 disabled:opacity-70 disabled:cursor-not-allowed'>
                <FaLock className='w-4 h-4' />
                {isSubmitting ? 'Processing...' : 'Confirm Order'}
              </button>
              <p className='text-xs text-center text-neutral-500 mt-4 flex items-center justify-center gap-1.5'>
                <FaLock className='w-3 h-3' /> Secure Encrypted Checkout
              </p>
            </div>
          </div>
          
        </form>
      </div>
    </div>
  );
}
