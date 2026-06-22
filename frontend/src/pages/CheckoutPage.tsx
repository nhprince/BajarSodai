import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, Truck, CreditCard, MapPin, CheckCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { formatPrice, storeSettings, districts } from '../data/mockData';
import { Button } from '../components/ui/Button';
import { generateOrderNumber } from '../lib/utils';

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const { t } = useLanguage();
  const [step, setStep] = useState<'form' | 'confirm' | 'success'>('form');
  const [orderId, setOrderId] = useState('');

  const [form, setForm] = useState({
    name: '',
    phone: '',
    address: '',
    district: 'Dhaka',
    city: '',
    postalCode: '',
    paymentMethod: 'cod' as 'cod' | 'bkash' | 'nagad',
    notes: '',
  });

  const deliveryCharge = totalPrice >= storeSettings.minOrderForFreeDelivery
    ? 0
    : (form.district === 'Dhaka'
      ? storeSettings.deliveryChargeInsideDhaka
      : storeSettings.deliveryChargeOutsideDhaka);

  const total = totalPrice + deliveryCharge;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('confirm');
  };

  const handleConfirmOrder = () => {
    const newOrderId = generateOrderNumber();
    setOrderId(newOrderId);
    setStep('success');
    clearCart();
  };

  if (items.length === 0 && step !== 'success') {
    return (
      <div className="container-main py-20 text-center">
        <h1 className="heading-2 mb-4">{t('Your cart is empty', 'আপনার কার্ট খালি')}</h1>
        <Link to="/products" className="btn-primary inline-flex items-center gap-2">
          {t('Go Shopping', 'কেনাকাটা করুন')}
        </Link>
      </div>
    );
  }

  if (step === 'success') {
    return (
      <div className="container-main py-20 text-center max-w-md mx-auto">
        <div className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-6 animate-fade-in">
          <CheckCircle size={40} className="text-green-400" />
        </div>
        <h1 className="heading-2 mb-3">{t('Order Placed!', 'অর্ডার সফল!')}</h1>
        <p className="text-muted mb-2">
          {t('Thank you for your order.', 'আপনার অর্ডারের জন্য ধন্যবাদ।')}
        </p>
        <p className="text-sm text-accent font-medium mb-6">
          {t('Order Number:', 'অর্ডার নম্বর:')} {orderId}
        </p>
        <div className="glass p-4 text-left text-sm space-y-2 mb-6">
          <p className="text-muted">
            <MapPin size={14} className="inline mr-1" />
            {form.address}, {form.district}
          </p>
          <p className="text-muted">
            <Truck size={14} className="inline mr-1" />
            {t('Delivery in 2-5 business days', '২-৫ কর্মদিবসের মধ্যে ডেলিভারি')}
          </p>
        </div>
        <Link to="/products">
          <Button>{t('Continue Shopping', 'কেনাকাটা চালিয়ে যান')}</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container-main py-8 md:py-12">
      <div className="flex items-center gap-3 mb-8">
        <Link to="/cart" className="text-muted hover:text-accent transition-colors">
          <ChevronLeft size={20} />
        </Link>
        <h1 className="heading-2">{t('Checkout', 'চেকআউট')}</h1>
      </div>

      {step === 'form' && (
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Shipping Info */}
          <div className="space-y-6">
            <div className="glass p-6">
              <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Truck size={18} className="text-accent" />
                {t('Shipping Information', 'শিপিং তথ্য')}
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-muted mb-1.5">{t('Full Name', 'পূর্ণ নাম')} *</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleInputChange}
                    required
                    className="input-field"
                    placeholder={t('Enter your name', 'আপনার নাম লিখুন')}
                  />
                </div>

                <div>
                  <label className="block text-sm text-muted mb-1.5">{t('Phone Number', 'ফোন নম্বর')} *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleInputChange}
                    required
                    className="input-field"
                    placeholder="+880 1XXX-XXXXXX"
                  />
                </div>

                <div>
                  <label className="block text-sm text-muted mb-1.5">{t('Address', 'ঠিকানা')} *</label>
                  <textarea
                    name="address"
                    value={form.address}
                    onChange={handleInputChange}
                    required
                    rows={3}
                    className="input-field resize-none"
                    placeholder={t('Enter full address', 'পূর্ণ ঠিকানা লিখুন')}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-muted mb-1.5">{t('District', 'জেলা')} *</label>
                    <select
                      name="district"
                      value={form.district}
                      onChange={handleInputChange}
                      className="input-field"
                    >
                      {districts.map(d => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-muted mb-1.5">{t('City', 'শহর')}</label>
                    <input
                      type="text"
                      name="city"
                      value={form.city}
                      onChange={handleInputChange}
                      className="input-field"
                      placeholder={t('City', 'শহর')}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-muted mb-1.5">{t('Postal Code', 'পোস্টাল কোড')}</label>
                  <input
                    type="text"
                    name="postalCode"
                    value={form.postalCode}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="1000"
                  />
                </div>

                <div>
                  <label className="block text-sm text-muted mb-1.5">{t('Order Notes (Optional)', 'অর্ডার নোট (ঐচ্ছিক)')}</label>
                  <textarea
                    name="notes"
                    value={form.notes}
                    onChange={handleInputChange}
                    rows={2}
                    className="input-field resize-none"
                    placeholder={t('Any special instructions...', 'কোনো বিশেষ নির্দেশনা...')}
                  />
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="glass p-6">
              <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                <CreditCard size={18} className="text-accent" />
                {t('Payment Method', 'পেমেন্ট পদ্ধতি')}
              </h2>
              
              <div className="space-y-3">
                {[
                  { value: 'cod', label: t('Cash on Delivery (COD)', 'ক্যাশ অন ডেলিভারি'), icon: '💵' },
                  { value: 'bkash', label: t('bKash', 'বিকাশ'), icon: '📱' },
                  { value: 'nagad', label: t('Nagad', 'নগদ'), icon: '📲' },
                ].map(method => (
                  <label
                    key={method.value}
                    className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
                      form.paymentMethod === method.value
                        ? 'border-accent bg-accent/5'
                        : 'border-border hover:border-accent/30'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={method.value}
                      checked={form.paymentMethod === method.value}
                      onChange={handleInputChange}
                      className="sr-only"
                    />
                    <span className="text-xl">{method.icon}</span>
                    <span className="text-sm font-medium">{method.label}</span>
                    <div className={`ml-auto w-4 h-4 rounded-full border-2 ${
                      form.paymentMethod === method.value
                        ? 'border-accent bg-accent'
                        : 'border-muted'
                    }`} />
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div className="glass p-6 sticky top-24">
              <h2 className="text-lg font-bold mb-4">{t('Order Summary', 'অর্ডার সারসংক্ষেপ')}</h2>
              
              <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
                {items.map(item => (
                  <div key={item.product.id} className="flex items-center gap-3">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-200 truncate">{item.product.name}</p>
                      <p className="text-xs text-muted">x{item.quantity}</p>
                    </div>
                    <span className="text-sm font-medium">
                      {formatPrice((item.product.salePrice || item.product.price) * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-border pt-4 space-y-3 text-sm">
                <div className="flex justify-between text-muted">
                  <span>{t('Subtotal', 'উপমোট')}</span>
                  <span>{formatPrice(totalPrice)}</span>
                </div>
                <div className="flex justify-between text-muted">
                  <span>{t('Delivery', 'ডেলিভারি')}</span>
                  <span>
                    {deliveryCharge === 0
                      ? <span className="text-green-400">{t('Free', 'বিনামূল্যে')}</span>
                      : formatPrice(deliveryCharge)
                    }
                  </span>
                </div>
                <div className="flex justify-between font-bold text-white text-base pt-2 border-t border-border">
                  <span>{t('Total', 'মোট')}</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>

              <Button type="submit" size="lg" className="w-full mt-6">
                {t('Review Order', 'অর্ডার পর্যালোচনা করুন')}
              </Button>
            </div>
          </div>
        </form>
      )}

      {/* Confirmation Step */}
      {step === 'confirm' && (
        <div className="max-w-2xl mx-auto">
          <div className="glass p-8">
            <h2 className="text-xl font-bold mb-6">{t('Confirm Your Order', 'অর্ডার নিশ্চিত করুন')}</h2>
            
            <div className="space-y-4 text-sm mb-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-muted">{t('Name:', 'নাম:')}</span>
                  <p className="font-medium">{form.name}</p>
                </div>
                <div>
                  <span className="text-muted">{t('Phone:', 'ফোন:')}</span>
                  <p className="font-medium">{form.phone}</p>
                </div>
              </div>
              <div>
                <span className="text-muted">{t('Address:', 'ঠিকানা:')}</span>
                <p className="font-medium">{form.address}, {form.district}{form.city ? `, ${form.city}` : ''}</p>
              </div>
              <div>
                <span className="text-muted">{t('Payment:', 'পেমেন্ট:')}</span>
                <p className="font-medium">
                  {form.paymentMethod === 'cod' && t('Cash on Delivery', 'ক্যাশ অন ডেলিভারি')}
                  {form.paymentMethod === 'bkash' && 'bKash'}
                  {form.paymentMethod === 'nagad' && 'Nagad'}
                </p>
              </div>
              <div className="border-t border-border pt-4">
                <span className="text-muted">{t('Total Amount:', 'মোট পরিমাণ:')}</span>
                <p className="text-2xl font-bold text-white">{formatPrice(total)}</p>
              </div>
            </div>

            <div className="flex gap-3">
              <Button variant="secondary" onClick={() => setStep('form')} className="flex-1">
                {t('Go Back', 'ফিরুন')}
              </Button>
              <Button onClick={handleConfirmOrder} className="flex-1">
                {t('Place Order', 'অর্ডার করুন')}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
