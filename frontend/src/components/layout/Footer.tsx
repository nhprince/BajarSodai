import { Link } from 'react-router-dom';
import { Store, Phone, Mail, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-surface/50 border-t border-border mt-20">
      <div className="container-main py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <Store size={18} className="text-white" />
              </div>
              <span className="text-xl font-bold text-gradient">BajarSodai</span>
            </Link>
            <p className="text-muted text-sm leading-relaxed">
              {t(
                'Your trusted online marketplace for quality products at the best prices.',
                'সেরা মূল্যে মানসম্মত পণ্যের জন্য আপনার বিশ্বস্ত অনলাইন মার্কেটপ্লেস।'
              )}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">{t('Quick Links', 'দ্রুত লিংক')}</h4>
            <ul className="space-y-2">
              {[
                { to: '/products', label: t('All Products', 'সব পণ্য') },
                { to: '/about', label: t('About Us', 'আমাদের সম্পর্কে') },
                { to: '/contact', label: t('Contact', 'যোগাযোগ') },
              ].map(link => (
                <li key={link.to}>
                  <Link to={link.to} className="text-muted text-sm hover:text-accent transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="font-semibold text-white mb-4">{t('Customer Service', 'গ্রাহক সেবা')}</h4>
            <ul className="space-y-2 text-muted text-sm">
              <li>{t('Delivery Information', 'ডেলিভারি তথ্য')}</li>
              <li>{t('Return Policy', 'ফেরত নীতিমালা')}</li>
              <li>{t('FAQs', 'সাধারণ প্রশ্ন')}</li>
              <li>{t('Privacy Policy', 'গোপনীয়তা নীতি')}</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4">{t('Contact Us', 'যোগাযোগ')}</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-muted text-sm">
                <Phone size={14} className="text-accent" />
                +880 1XXX-XXXXXX
              </li>
              <li className="flex items-center gap-2 text-muted text-sm">
                <Mail size={14} className="text-accent" />
                hello@bajarsodai.com
              </li>
              <li className="flex items-start gap-2 text-muted text-sm">
                <MapPin size={14} className="text-accent mt-0.5" />
                Dhaka, Bangladesh
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted text-xs">
            © {new Date().getFullYear()} BajarSodai. {t('All rights reserved.', 'সর্বস্বত্ব সংরক্ষিত।')}
          </p>
          <div className="flex items-center gap-4 text-muted text-xs">
            <span>{t('Terms of Service', 'সেবার শর্তাবলী')}</span>
            <span>•</span>
            <span>{t('Privacy Policy', 'গোপনীয়তা নীতি')}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
