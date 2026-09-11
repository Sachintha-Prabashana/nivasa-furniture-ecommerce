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
              <h2 className='text-xl font-bold text-[#4a4036] mb-4'>1. Contact Information</h2>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                <div className='form-control'>
                  <label className='label'><span className='label-text font-medium'>Email address *</span></label>
                  <input type='email' {...register('email', { required: true })} placeholder='john@example.com' className='input input-bordered focus:outline-none focus:border-[#4a4036]' />
                </div>
                <div className='form-control'>
                  <label className='label'><span className='label-text font-medium'>Phone number *</span></label>
                  <input type='tel' {...register('phone', { required: true })} placeholder='+94 77 123 4567' className='input input-bordered focus:outline-none focus:border-[#4a4036]' />
                </div>
              </div>
            </section>

            {/* Shipping Address */}
            <section>
              <h2 className='text-xl font-bold text-[#4a4036] mb-4'>2. Shipping Address</h2>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                <div className='form-control'>
                  <label className='label'><span className='label-text font-medium'>First name *</span></label>
                  <input type='text' {...register('firstName', { required: true })} placeholder='John' className='input input-bordered focus:outline-none focus:border-[#4a4036]' />
                </div>
                <div className='form-control'>
                  <label className='label'><span className='label-text font-medium'>Last name *</span></label>
                  <input type='text' {...register('lastName', { required: true })} placeholder='Doe' className='input input-bordered focus:outline-none focus:border-[#4a4036]' />
                </div>
                <div className='form-control md:col-span-2'>
                  <label className='label'><span className='label-text font-medium'>Address *</span></label>
                  <input type='text' {...register('address', { required: true })} placeholder='Apartment, suite, etc.' className='input input-bordered focus:outline-none focus:border-[#4a4036]' />
                </div>
                <div className='form-control'>
                  <label className='label'><span className='label-text font-medium'>City *</span></label>
                  <input type='text' {...register('city', { required: true })} placeholder='Colombo' className='input input-bordered focus:outline-none focus:border-[#4a4036]' />
                </div>
                <div className='form-control'>
                  <label className='label'><span className='label-text font-medium'>Postal code *</span></label>
                  <input type='text' {...register('postalCode', { required: true })} placeholder='00100' className='input input-bordered focus:outline-none focus:border-[#4a4036]' />
                </div>
              </div>
            </section>

            {/* Payment Method */}
            <section>
              <h2 className='text-xl font-bold text-[#4a4036] mb-4'>3. Payment Method</h2>
              <div className='flex flex-col gap-4'>
                <label className='flex items-center gap-4 p-4 border border-[#e8e4dc] rounded-xl cursor-pointer hover:bg-neutral-50 transition-colors'>
                  <input type='radio' value="Credit Card" {...register('paymentMethod')} className='radio radio-sm border-[#4a4036] checked:bg-[#4a4036]' />
                  <div className='flex-1'>
                    <span className='font-bold text-neutral-800 block'>Credit Card</span>
                  </div>
                  <div className='flex gap-2 text-neutral-400'>
                    <FaCreditCard className='w-6 h-6' />
                  </div>
                </label>
                
                <label className='flex items-center gap-4 p-4 border border-[#e8e4dc] rounded-xl cursor-pointer hover:bg-neutral-50 transition-colors bg-[#fdfcfb]'>
                  <input type='radio' value="Cash on Delivery" {...register('paymentMethod')} className='radio radio-sm border-[#4a4036] checked:bg-[#4a4036]' />
                  <div className='flex-1'>
                    <span className='font-bold text-neutral-800 block'>Cash on Delivery (COD)</span>
                    <span className='text-xs text-neutral-500 mt-1 block'>Pay in cash upon delivery.</span>
                  </div>
                  <FaTruck className='w-6 h-6 text-neutral-400' />
                </label>

                <label className='flex items-center gap-4 p-4 border border-[#e8e4dc] rounded-xl cursor-pointer hover:bg-neutral-50 transition-colors'>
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
                <input type='text' placeholder='Discount code' className='input input-bordered w-full focus:outline-none focus:border-[#4a4036]' />
                <button type='button' className='btn bg-neutral-200 hover:bg-neutral-300 text-neutral-800 border-none'>Apply</button>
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
