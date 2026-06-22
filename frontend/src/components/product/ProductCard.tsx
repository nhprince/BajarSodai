import { Link } from 'react-router-dom';
import { ShoppingCart, Heart } from 'lucide-react';
import { Product } from '../../types';
import { formatPrice } from '../../data/mockData';
import { useCart } from '../../context/CartContext';
import { Button } from './Button';
import { Badge } from './Badge';
import { useLanguage } from '../../context/LanguageContext';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const { lang } = useLanguage();
  const { t } = useLanguage();

  const hasSale = product.salePrice && product.salePrice < product.price;
  const discountPercent = hasSale
    ? Math.round(((product.price - (product.salePrice || 0)) / product.price) * 100)
    : 0;

  return (
    <div className="card group relative overflow-hidden">
      {/* Image */}
      <Link to={`/products/${product.id}`} className="block relative overflow-hidden rounded-xl">
        <div className="aspect-square overflow-hidden bg-surface-light rounded-xl">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            loading="lazy"
          />
        </div>
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {hasSale && (
            <Badge variant="danger">-{discountPercent}%</Badge>
          )}
          {product.stock < 10 && product.stock > 0 && (
            <Badge variant="warning">{t('Low Stock', 'কম মজুদ')}</Badge>
          )}
          {product.stock === 0 && (
            <Badge variant="danger">{t('Out of Stock', 'মজুদ নেই')}</Badge>
          )}
        </div>

        {/* Wishlist */}
        <button
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-bg/80 backdrop-blur-sm flex items-center justify-center
                     opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-red-500/20"
          onClick={(e) => {
            e.preventDefault();
            // Wishlist toggle logic
          }}
        >
          <Heart size={16} className="text-gray-300 hover:text-red-400" />
        </button>
      </Link>

      {/* Content */}
      <div className="mt-4 space-y-2">
        <Link to={`/products/${product.id}`}>
          <h3 className="font-medium text-sm text-gray-200 hover:text-accent transition-colors line-clamp-2">
            {lang === 'bn' && product.nameBn ? product.nameBn : product.name}
          </h3>
        </Link>

        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-white">
            {formatPrice(hasSale ? product.salePrice! : product.price)}
          </span>
          {hasSale && (
            <span className="text-sm text-muted line-through">
              {formatPrice(product.price)}
            </span>
          )}
        </div>

        {/* Add to Cart */}
        <Button
          variant="secondary"
          size="sm"
          className="w-full gap-2"
          onClick={() => addItem(product)}
          disabled={product.stock === 0}
        >
          <ShoppingCart size={14} />
          {product.stock === 0
            ? t('Out of Stock', 'মজুদ নেই')
            : t('Add to Cart', 'কার্টে যোগ করুন')
          }
        </Button>
      </div>
    </div>
  );
}
