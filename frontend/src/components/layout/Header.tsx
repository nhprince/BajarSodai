import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Search, Menu, X, Store } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { cn } from '../lib/utils';

export default function Header() {
  const { totalItems } = useCart();
  const { lang, setLang, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: '/', label: t('Home', 'হোম') },
    { path: '/products', label: t('Products', 'পণ্য') },
    { path: '/about', label: t('About', 'আমাদের সম্পর্কে') },
    { path: '/contact', label: t('Contact', 'যোগাযোগ') },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-bg/80 backdrop-blur-xl border-b border-border/50">
      <div className="container-main">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center 
                          group-hover:shadow-lg group-hover:shadow-indigo-500/30 transition-all duration-300">
              <Store size={18} className="text-white" />
            </div>
            <span className="text-xl font-bold text-gradient hidden sm:block">BajarSodai</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  'px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300',
                  isActive(link.path)
                    ? 'bg-accent/10 text-accent'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Language Toggle */}
            <button
              onClick={() => setLang(lang === 'en' ? 'bn' : 'en')}
              className="hidden sm:flex px-3 py-1.5 text-xs font-medium rounded-lg border border-border 
                         hover:border-accent/50 hover:text-accent transition-all"
            >
              {lang === 'en' ? 'বাং' : 'EN'}
            </button>

            {/* Search Toggle */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 rounded-lg hover:bg-white/5 transition-colors"
            >
              <Search size={20} className="text-gray-300" />
            </button>

            {/* Cart */}
            <Link to="/cart" className="relative p-2 rounded-lg hover:bg-white/5 transition-colors">
              <ShoppingCart size={20} className="text-gray-300" />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-accent text-white text-xs font-bold 
                               rounded-full flex items-center justify-center animate-fade-in">
                  {totalItems > 99 ? '99+' : totalItems}
                </span>
              )}
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-white/5 transition-colors"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Search Bar */}
        {searchOpen && (
          <div className="pb-4 animate-fade-in">
            <div className="relative">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
              <input
                type="text"
                placeholder={t('Search products...', 'পণ্য খুঁজুন...')}
                className="input-field pl-11"
                autoFocus
              />
            </div>
          </div>
        )}

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 border-t border-border mt-2 pt-4 animate-slide-up">
            <nav className="flex flex-col gap-1">
              {navLinks.map(link => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    'px-4 py-3 rounded-lg text-sm font-medium transition-all',
                    isActive(link.path)
                      ? 'bg-accent/10 text-accent'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <button
                onClick={() => setLang(lang === 'en' ? 'bn' : 'en')}
                className="px-4 py-3 text-left text-sm text-gray-300 hover:text-white"
              >
                {lang === 'en' ? 'বাংলা ভাষা' : 'Switch to English'}
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
