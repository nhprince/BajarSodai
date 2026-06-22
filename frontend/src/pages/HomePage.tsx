import { Link } from 'react-router-dom';
import { ArrowRight, Truck, Shield, RefreshCw, Headphones } from 'lucide-react';
import { products, categories } from '@data/mockData';
import ProductCard from '@components/product/ProductCard';
import { Button } from '@components/ui/Button';
import { useLanguage } from '@context/LanguageContext';

export default function HomePage() {
  const { t } = useLanguage();
  const featuredProducts = products.filter(p => p.active).slice(0, 8);
  const saleProducts = products.filter(p => p.salePrice && p.active).slice(0, 4);

  const features = [
    { icon: Truck, title: t('Fast Delivery', 'দ্রুত ডেলিভারি'), desc: t('Inside Dhaka 24-48h', 'ঢাকার মধ্যে ২৪-৪৮ ঘণ্টা') },
    { icon: Shield, title: t('Secure Payment', 'নিরাপদ পেমেন্ট'), desc: t('100% secure transactions', '১০০% নিরাপদ লেনদেন') },
    { icon: RefreshCw, title: t('Easy Returns', 'সহজ ফেরত'), desc: t('7-day return policy', '৭ দিনের ফেরত নীতি') },
    { icon: Headphones, title: t('24/7 Support', '২৪/৭ সাপোর্ট'), desc: t('Always here to help', 'সবসময় সাহায্যে প্রস্তুত') },
  ];

  return (
    <div className="space-y-16 md:space-y-24 pb-16">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] md:min-h-[calc(100vh-5.5rem)] flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600"
            alt="Hero"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-bg/60 via-bg/80 to-bg" />
        </div>

        <div className="container-main relative z-10 py-12 md:py-20">
          <div className="max-w-3xl">
            <div className="animate-slide-up">
              <span className="inline-block px-4 py-1.5 bg-accent/10 text-accent text-sm font-medium rounded-full mb-6">
                🎉 {t('Grand Sale - Up to 50% Off!', 'গ্র্যান্ড সেল - ৫০% পর্যন্ত ছাড়!')}
              </span>
              <h1 className="heading-1 mb-6 leading-tight">
                {t(
                  'Shop Smart, Live Better',
                  'স্মার্ট কেনাকাটা, ভালো জীবন'
                )}
              </h1>
              <p className="text-lg md:text-xl text-muted mb-8 max-w-xl">
                {t(
                  'Discover quality products at unbeatable prices. From electronics to fashion, we have everything you need.',
                  'অতুলনীয় মূল্যে মানসম্মত পণ্য আবিষ্কার করুন। ইলেকট্রনিক্স থেকে ফ্যাশন পর্যন্ত, আপনার যা দরকার সব আমাদের কাছে আছে।'
                )}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/products">
                  <Button size="lg" className="gap-2">
                    {t('Shop Now', 'এখনই কিনুন')}
                    <ArrowRight size={18} />
                  </Button>
                </Link>
                <Link to="/about">
                  <Button variant="secondary" size="lg">
                    {t('Learn More', 'আরো জানুন')}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Bar */}
      <section className="container-main -mt-8 relative z-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {features.map((feature, i) => (
            <div
              key={i}
              className="glass p-4 md:p-6 text-center hover:border-accent/30 transition-all duration-300"
            >
              <feature.icon size={24} className="text-accent mx-auto mb-3" />
              <h3 className="font-semibold text-sm text-white mb-1">{feature.title}</h3>
              <p className="text-xs text-muted">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="container-main">
        <div className="flex items-center justify-between mb-8">
          <h2 className="heading-2">{t('Categories', 'বিভাগ')}</h2>
          <Link to="/products" className="text-accent text-sm hover:underline">
            {t('View All', 'সব দেখুন')} →
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map(cat => (
            <Link
              key={cat.id}
              to={`/products?category=${cat.slug}`}
              className="glass p-6 text-center group hover:border-accent/30 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-3
                            group-hover:bg-accent/20 transition-colors">
                <span className="text-2xl">
                  {cat.id === 'cat-1' && '📱'}
                  {cat.id === 'cat-2' && '👕'}
                  {cat.id === 'cat-3' && '🏠'}
                  {cat.id === 'cat-4' && '✨'}
                  {cat.id === 'cat-5' && '🛒'}
                  {cat.id === 'cat-6' && '⚽'}
                </span>
              </div>
              <h3 className="font-medium text-sm text-gray-200 group-hover:text-accent transition-colors">
                {cat.name}
              </h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="container-main">
        <div className="flex items-center justify-between mb-8">
          <h2 className="heading-2">{t('Featured Products', 'বিশেষ পণ্য')}</h2>
          <Link to="/products" className="text-accent text-sm hover:underline">
            {t('View All', 'সব দেখুন')} →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Sale Banner */}
      {saleProducts.length > 0 && (
        <section className="container-main">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-600/20 to-purple-600/20 border border-indigo-500/20 p-8 md:p-12">
            <div className="relative z-10">
              <h2 className="heading-2 mb-4 text-gradient">
                {t('🔥 Flash Sale!', '⚡ ফ্ল্যাশ সেল!')}
              </h2>
              <p className="text-muted mb-6 max-w-md">
                {t(
                  'Grab these amazing deals before they\'re gone. Limited time offers on selected products!',
                  'এগুলো হারানোর আগে পেয়ে যান। নির্দিষ্ট পণ্যে সীমিত সময়ের অফার!'
                )}
              </p>
              <Link to="/products?sale=true">
                <Button size="lg" className="gap-2">
                  {t('Shop Sale', 'সেল কিনুন')}
                  <ArrowRight size={18} />
                </Button>
              </Link>
            </div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />
          </div>
        </section>
      )}

      {/* All Products */}
      <section className="container-main">
        <div className="flex items-center justify-between mb-8">
          <h2 className="heading-2">{t('New Arrivals', 'নতুন আগমন')}</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {products.filter(p => p.active).slice(0, 4).map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
