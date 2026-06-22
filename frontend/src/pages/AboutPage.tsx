import { Link } from 'react-router-dom';
import { Users, Target, Award, Heart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function AboutPage() {
  const { t } = useLanguage();

  const values = [
    { icon: Target, title: t('Our Mission', 'আমাদের লক্ষ্য'), desc: t('To provide quality products at affordable prices to every Bangladeshi.', 'প্রতিটি বাংলাদেশিকে সাশ্রয়ী মূল্যে মানসম্মত পণ্য সরবরাহ করা।') },
    { icon: Users, title: t('Our Team', 'আমাদের দল'), desc: t('A passionate team dedicated to serving customers across Bangladesh.', 'বাংলাদেশ জুড়ে গ্রাহকদের সেবা করতে নিবেদিত একটি উৎসাহী দল।') },
    { icon: Award, title: t('Quality First', 'মান প্রথম'), desc: t('We ensure every product meets our strict quality standards.', 'আমরা নিশ্চিত করি যে প্রতিটি পণ্য আমাদের কঠোর মান মানদণ্ড পূরণ করে।') },
    { icon: Heart, title: t('Customer Love', 'গ্রাহক ভালোবাসা'), desc: t('Customer satisfaction is our top priority.', 'গ্রাহক সন্তুষ্টি আমাদের শীর্ষ অগ্রাধিকার।') },
  ];

  return (
    <div className="container-main py-8 md:py-12">
      {/* Hero */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="heading-1 mb-6">{t('About BajarSodai', 'বাজারসদাই সম্পর্কে')}</h1>
        <p className="text-lg text-muted leading-relaxed">
          {t(
            'BajarSodai is Bangladesh\'s trusted online marketplace, connecting buyers with quality products at the best prices. We believe everyone deserves access to great products, regardless of location.',
            'বাজারসদাই বাংলাদেশের বিশ্বস্ত অনলাইন মার্কেটপ্লেস, সেরা মূল্যে ক্রেতাদের মানসম্মত পণ্যের সাথে সংযুক্ত করে। আমরা বিশ্বাস করি অবস্থান যাই হোক, প্রত্যেকের সেরা পণ্যে প্রবেশাধিকার প্রাপ্য।'
          )}
        </p>
      </div>

      {/* Story */}
      <div className="glass p-8 md:p-12 mb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="heading-2 mb-4">{t('Our Story', 'আমাদের গল্প')}</h2>
            <div className="space-y-4 text-muted leading-relaxed">
              <p>
                {t(
                  'Started in 2024, BajarSodai was born from a simple idea: make quality products accessible to everyone in Bangladesh.',
                  '২০২৪ সালে শুরু হওয়া বাজারসদাই একটি সহজ ধারণা থেকে জন্ম নেয়: বাংলাদেশের সকলের জন্য মানসম্মত পণ্য প্রাপ্য করে তোলা।'
                )}
              </p>
              <p>
                {t(
                  'Today, we serve thousands of customers across all districts, with a commitment to fast delivery, secure payments, and exceptional customer service.',
                  'আজ আমরা সব জেলায় হাজার হাজার গ্রাহককে সেবা দিচ্ছি, দ্রুত ডেলিভারি, নিরাপদ পেমেন্ট এবং ব্যতিক্রমী গ্রাহক সেবার প্রতিশ্রুতি নিয়ে।'
                )}
              </p>
            </div>
          </div>
          <div className="aspect-video rounded-2xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800"
              alt="About"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {values.map((value, i) => (
          <div key={i} className="glass p-6 text-center hover:border-accent/30 transition-all duration-300">
            <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
              <value.icon size={24} className="text-accent" />
            </div>
            <h3 className="font-bold text-white mb-2">{value.title}</h3>
            <p className="text-sm text-muted">{value.desc}</p>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="text-center mt-16">
        <Link to="/products" className="btn-primary inline-flex">
          {t('Start Shopping', 'কেনাকাটা শুরু করুন')}
        </Link>
      </div>
    </div>
  );
}
