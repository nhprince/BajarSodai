import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, ChevronLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { formatPrice, storeSettings } from '../data/mockData';
import { Button } from '../components/ui/Button';

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalPrice, clearCart } = useCart();
  const { t } = useLanguage();

  const deliveryCharge = totalPrice >= storeSettings.minOrderForFreeDelivery
    ? 0
    : storeSettings.deliveryChargeInsideDhaka;

  const total = totalPrice + deliveryCharge;

  if (items.length === 0) {
    return (
      <div className="container-main py-20 text-center">
        <div className="max-w-md mx-auto">
          <ShoppingBag size={64} className="text-muted mx-auto mb-6" />
          <h1 className="heading-2 mb-3">{t('Your cart is empty', 'আপনার কার্ট খালি')}</h1>
          <p className="text-muted mb-8">
            {t('Looks like you haven\'t added anything yet.', 'মনে হচ্ছে আপনি এখনও কিছু যোগ করেননি।')}
          </p>
          <Link to="/products">
            <Button size="lg" className="gap-2">
              {t('Start Shopping', 'কেনাকাটা শুরু করুন')}
              <ArrowRight size={18} />
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-main py-8 md:py-12">
      <div className="flex items-center gap-3 mb-8">
        <Link to="/products" className="text-muted hover:text-accent transition-colors">
          <ChevronLeft size={20} />
        </Link>
        <h1 className="heading-2">
          {t('Shopping Cart', 'শপিং কার্ট')} ({items.length})
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map(item => (
            <div key={item.product.id} className="glass p-4 flex gap-4">
              {/* Image */}
              <Link to={`/products/${item.product.id}`} className="w-20 h-20 md:w-24 md:h-24 rounded-xl overflow-hidden flex-shrink-0">
                <img
                  src={item.product.images[0]}
                  alt={item.product.name}
                  className="w-full h-full object-cover"
                />
              </Link>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <Link to={`/products/${item.product.id}`} className="font-medium text-sm text-gray-200 hover:text-accent transition-colors line-clamp-1">
                  {item.product.name}
                </Link>
                {item.selectedVariant && (
                  <p className="text-xs text-muted mt-0.5">
                    {item.selectedVariant.name}: {item.selectedVariant.option}
                  </p>
                )}
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center border border-border rounded-lg overflow-hidden">
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                      className="p-2 hover:bg-white/5 transition-colors"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="px-3 py-1 text-sm font-medium">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      className="p-2 hover:bg-white/5 transition-colors"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-bold text-white">
                      {formatPrice((item.product.salePrice || item.product.price) * item.quantity)}
                    </span>
                    <button
                      onClick={() => removeItem(item.product.id)}
                      className="p-2 text-muted hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}

          <button
            onClick={clearCart}
            className="text-sm text-muted hover:text-red-400 transition-colors"
          >
            {t('Clear Cart', 'কার্ট খালি করুন')}
          </button>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="glass p-6 sticky top-24">
            <h2 className="text-lg font-bold mb-4">{t('Order Summary', 'অর্ডার সারসংক্ষেপ')}</h2>
            
            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-muted">
                <span>{t('Subtotal', 'উপমোট')}</span>
                <span>{formatPrice(totalPrice)}</span>
              </div>
              <div className="flex justify-between text-muted">
                <span>{t('Delivery Charge', 'ডেলিভারি চার্জ')}</span>
                <span>
                  {deliveryCharge === 0
                    ? <span className="text-green-400">{t('Free', 'বিনামূল্যে')}</span>
                    : formatPrice(deliveryCharge)
                  }
                </span>
              </div>
              {deliveryCharge === 0 && (
                <p className="text-xs text-green-400/80">
                  ✓ {t('Free delivery on orders above', 'বিনামূল্যে ডেলিভারি অর্ডারের উপর')} {formatPrice(storeSettings.minOrderForFreeDelivery)}
                </p>
              )}
              <div className="border-t border-border pt-3 flex justify-between font-bold text-white text-base">
                <span>{t('Total', 'মোট')}</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>

            <Link to="/checkout" className="block mt-6">
              <Button size="lg" className="w-full gap-2">
                {t('Proceed to Checkout', 'চেকআউট করুন')}
                <ArrowRight size={18} />
              </Button>
            </Link>

            <p className="text-xs text-muted text-center mt-4">
              {t('Cash on Delivery available', 'ক্যাশ অন ডেলিভারি পাওয়া যাচ্ছে')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
