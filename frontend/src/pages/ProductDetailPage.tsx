import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, Heart, ChevronLeft, Minus, Plus, Truck, Shield, RefreshCw } from 'lucide-react';
import { products, formatPrice, categories } from '../data/mockData';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { Button } from '../components/ui/Button';
import ProductCard from '../components/product/ProductCard';

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { addItem } = useCart();
  const { lang, t } = useLanguage();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});

  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="container-main py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">{t('Product Not Found', 'পণ্য পাওয়া যায়নি')}</h1>
        <Link to="/products" className="btn-primary inline-flex items-center gap-2">
          <ChevronLeft size={18} />
          {t('Back to Products', 'পণ্যে ফিরুন')}
        </Link>
      </div>
    );
  }

  const category = categories.find(c => c.id === product.categoryId);
  const hasSale = product.salePrice && product.salePrice < product.price;
  const currentPrice = hasSale ? product.salePrice! : product.price;
  const relatedProducts = products
    .filter(p => p.categoryId === product.categoryId && p.id !== product.id)
    .slice(0, 4);

  const handleVariantSelect = (variantName: string, optionName: string) => {
    setSelectedVariants(prev => ({ ...prev, [variantName]: optionName }));
  };

  return (
    <div className="container-main py-8 md:py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted mb-8">
        <Link to="/" className="hover:text-accent">{t('Home', 'হোম')}</Link>
        <span>/</span>
        <Link to="/products" className="hover:text-accent">{t('Products', 'পণ্য')}</Link>
        {category && (
          <>
            <span>/</span>
            <Link to={`/products?category=${category.slug}`} className="hover:text-accent">
              {category.name}
            </Link>
          </>
        )}
        <span>/</span>
        <span className="text-white truncate">{lang === 'bn' && product.nameBn ? product.nameBn : product.name}</span>
      </nav>

      {/* Product Info */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 mb-16">
        {/* Images */}
        <div className="space-y-4">
          <div className="aspect-square overflow-hidden rounded-2xl bg-surface-light border border-border">
            <img
              src={product.images[selectedImage]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 ${
                    selectedImage === i ? 'border-accent' : 'border-border hover:border-accent/50'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold mb-2">
              {lang === 'bn' && product.nameBn ? product.nameBn : product.name}
            </h1>
            <div className="flex items-center gap-3 text-sm text-muted">
              <span>SKU: {product.sku}</span>
              <span>•</span>
              <span className={product.stock > 0 ? 'text-green-400' : 'text-red-400'}>
                {product.stock > 0
                  ? `${t('In Stock', 'মজুদ')} (${product.stock})`
                  : t('Out of Stock', 'মজুদ নেই')
                }
              </span>
            </div>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-bold text-white">
              {formatPrice(currentPrice)}
            </span>
            {hasSale && (
              <>
                <span className="text-lg text-muted line-through">
                  {formatPrice(product.price)}
                </span>
                <span className="text-sm font-medium text-green-400">
                  {Math.round(((product.price - product.salePrice!) / product.price) * 100)}% {t('OFF', 'ছাড়')}
                </span>
              </>
            )}
          </div>

          {/* Description */}
          <p className="text-muted leading-relaxed">{product.description}</p>

          {/* Variants */}
          {product.variants.map(variant => (
            <div key={variant.name}>
              <h4 className="text-sm font-medium text-gray-300 mb-2">{variant.name}</h4>
              <div className="flex flex-wrap gap-2">
                {variant.options.map(option => (
                  <button
                    key={option.name}
                    onClick={() => handleVariantSelect(variant.name, option.name)}
                    className={`px-4 py-2 text-sm rounded-lg border transition-all ${
                      selectedVariants[variant.name] === option.name
                        ? 'border-accent bg-accent/10 text-accent'
                        : 'border-border hover:border-accent/50 text-gray-300'
                    }`}
                  >
                    {option.name}
                    {option.priceMod > 0 && (
                      <span className="ml-1 text-xs text-muted">
                        (+{formatPrice(option.priceMod)})
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          ))}

          {/* Quantity */}
          <div>
            <h4 className="text-sm font-medium text-gray-300 mb-2">{t('Quantity', 'পরিমাণ')}</h4>
            <div className="flex items-center gap-3">
              <div className="flex items-center border border-border rounded-xl overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3 hover:bg-white/5 transition-colors"
                >
                  <Minus size={16} />
                </button>
                <span className="px-5 py-3 font-medium text-sm min-w-[3rem] text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="p-3 hover:bg-white/5 transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <Button
              size="lg"
              className="flex-1 gap-2"
              onClick={() => addItem(product, quantity, Object.keys(selectedVariants).length > 0 
                ? { name: Object.keys(selectedVariants)[0], option: Object.values(selectedVariants)[0] }
                : undefined
              )}
              disabled={product.stock === 0}
            >
              <ShoppingCart size={18} />
              {t('Add to Cart', 'কার্টে যোগ করুন')}
            </Button>
            <Button variant="secondary" size="lg" className="px-4">
              <Heart size={18} />
            </Button>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-border">
            <div className="text-center">
              <Truck size={20} className="text-accent mx-auto mb-1" />
              <span className="text-xs text-muted">{t('Fast Delivery', 'দ্রুত ডেলিভারি')}</span>
            </div>
            <div className="text-center">
              <Shield size={20} className="text-accent mx-auto mb-1" />
              <span className="text-xs text-muted">{t('Genuine Product', 'আসল পণ্য')}</span>
            </div>
            <div className="text-center">
              <RefreshCw size={20} className="text-accent mx-auto mb-1" />
              <span className="text-xs text-muted">{t('7-Day Return', '৭ দিন ফেরত')}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section>
          <h2 className="heading-2 mb-6">{t('Related Products', 'সম্পর্কিত পণ্য')}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {relatedProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
