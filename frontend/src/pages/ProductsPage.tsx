import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, Grid3X3, LayoutList, ChevronDown } from 'lucide-react';
import { products, categories } from '../data/mockData';
import ProductCard from '../components/product/ProductCard';
import { useLanguage } from '../context/LanguageContext';
import { cn } from '../lib/utils';

export default function ProductsPage() {
  const { t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const [sortBy, setSortBy] = useState('featured');
  const [gridCols, setGridCols] = useState(3);
  const [showFilters, setShowFilters] = useState(false);

  const categoryFilter = searchParams.get('category');
  const saleFilter = searchParams.get('sale') === 'true';

  const filteredProducts = useMemo(() => {
    let filtered = products.filter(p => p.active);

    if (categoryFilter) {
      const cat = categories.find(c => c.slug === categoryFilter);
      if (cat) filtered = filtered.filter(p => p.categoryId === cat.id);
    }

    if (saleFilter) {
      filtered = filtered.filter(p => p.salePrice && p.salePrice < p.price);
    }

    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => (a.salePrice || a.price) - (b.salePrice || b.price));
        break;
      case 'price-high':
        filtered.sort((a, b) => (b.salePrice || b.price) - (a.salePrice || a.price));
        break;
      case 'newest':
        filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
    }

    return filtered;
  }, [categoryFilter, saleFilter, sortBy]);

  const activeCategory = categoryFilter
    ? categories.find(c => c.slug === categoryFilter)
    : null;

  return (
    <div className="container-main py-8 md:py-12">
      {/* Header */}
      <div className="mb-8">
        <h1 className="heading-2 mb-2">
          {activeCategory
            ? (t(activeCategory.name, activeCategory.nameBn || activeCategory.name))
            : saleFilter
              ? t('Sale Items', 'সেল পণ্য')
              : t('All Products', 'সব পণ্য')
          }
        </h1>
        <p className="text-muted">
          {filteredProducts.length} {t('products found', 'পণ্য পাওয়া গেছে')}
        </p>
      </div>

      {/* Toolbar */}
      <div className="glass p-4 mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="md:hidden flex items-center gap-2 px-3 py-2 text-sm rounded-lg border border-border hover:border-accent/50 transition-colors"
          >
            <SlidersHorizontal size={16} />
            {t('Filters', 'ফিল্টার')}
          </button>

          {/* Category Pills - Desktop */}
          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={() => {
                searchParams.delete('category');
                searchParams.delete('sale');
                setSearchParams(searchParams);
              }}
              className={cn(
                'px-3 py-1.5 text-sm rounded-lg transition-all',
                !categoryFilter && !saleFilter
                  ? 'bg-accent text-white'
                  : 'text-muted hover:text-white hover:bg-white/5'
              )}
            >
              {t('All', 'সব')}
            </button>
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => {
                  searchParams.set('category', cat.slug);
                  setSearchParams(searchParams);
                }}
                className={cn(
                  'px-3 py-1.5 text-sm rounded-lg transition-all',
                  categoryFilter === cat.slug
                    ? 'bg-accent text-white'
                    : 'text-muted hover:text-white hover:bg-white/5'
                )}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Sort */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none bg-surface border border-border rounded-lg px-3 py-2 pr-8 text-sm 
                         text-gray-300 focus:outline-none focus:border-accent cursor-pointer"
            >
              <option value="featured">{t('Featured', 'বিশেষ')}</option>
              <option value="newest">{t('Newest', 'নতুন')}</option>
              <option value="price-low">{t('Price: Low to High', 'মূল্য: কম থেকে বেশি')}</option>
              <option value="price-high">{t('Price: High to Low', 'মূল্য: বেশি থেকে কম')}</option>
            </select>
            <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted pointer-events-none" />
          </div>

          {/* Grid Toggle */}
          <div className="hidden md:flex items-center gap-1 border border-border rounded-lg p-1">
            <button
              onClick={() => setGridCols(3)}
              className={cn('p-1.5 rounded', gridCols === 3 ? 'bg-accent/20 text-accent' : 'text-muted')}
            >
              <Grid3X3 size={16} />
            </button>
            <button
              onClick={() => setGridCols(2)}
              className={cn('p-1.5 rounded', gridCols === 2 ? 'bg-accent/20 text-accent' : 'text-muted')}
            >
              <LayoutList size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Filters */}
      {showFilters && (
        <div className="md:hidden glass p-4 mb-6 animate-slide-up">
          <h3 className="font-medium text-sm mb-3">{t('Categories', 'বিভাগ')}</h3>
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => {
                  searchParams.set('category', cat.slug);
                  setSearchParams(searchParams);
                  setShowFilters(false);
                }}
                className={cn(
                  'px-3 py-1.5 text-xs rounded-lg transition-all',
                  categoryFilter === cat.slug
                    ? 'bg-accent text-white'
                    : 'bg-surface-light text-muted hover:text-white'
                )}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Products Grid */}
      {filteredProducts.length > 0 ? (
        <div className={cn(
          'grid gap-4 md:gap-6',
          gridCols === 3
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
            : 'grid-cols-1 sm:grid-cols-2'
        )}>
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-muted text-lg">
            {t('No products found', 'কোনো পণ্য পাওয়া যায়নি')}
          </p>
        </div>
      )}
    </div>
  );
}
