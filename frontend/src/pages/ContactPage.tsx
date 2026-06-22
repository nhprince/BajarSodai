import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Button } from '../components/ui/Button';

export default function ContactPage() {
  const { t } = useLanguage();

  const contactInfo = [
    { icon: Phone, title: t('Phone', 'ফোন'), value: '+880 1XXX-XXXXXX', sub: t('Sat-Thu, 9AM-6PM', 'শনি-বৃহঃ, ৯টা-৬টা') },
    { icon: Mail, title: t('Email', 'ইমেইল'), value: 'hello@bajarsodai.com', sub: t('We reply within 24 hours', 'আমরা ২৪ ঘণ্টার মধ্যে উত্তর দিই') },
    { icon: MapPin, title: t('Address', 'ঠিকানা'), value: 'Dhaka, Bangladesh', sub: t('Head Office', 'প্রধান কার্যালয়') },
    { icon: Clock, title: t('Business Hours', 'ব্যবসায়িক সময়'), value: t('Sat - Thu', 'শনি - বৃহঃ'), sub: t('9:00 AM - 6:00 PM BDT', '৯:০০ - ১৮:০০ বাংলাদেশ সময়') },
  ];

  return (
    <div className="container-main py-8 md:py-12">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="heading-1 mb-4">{t('Contact Us', 'যোগাযোগ করুন')}</h1>
        <p className="text-muted text-lg">
          {t(
            'Have a question or need help? We\'d love to hear from you. Send us a message and we\'ll respond as soon as possible.',
            'কোনো প্রশ্ন বা সাহায্য দরকার? আমরা আপনার কাছ থেকে শুনতে চাই। আমাদের একটি বার্তা পাঠান এবং আমরা যত দ্রুত সম্ভব উত্তর দেব।'
          )}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Contact Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {contactInfo.map((info, i) => (
            <div key={i} className="glass p-6 hover:border-accent/30 transition-all duration-300">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center mb-3">
                <info.icon size={18} className="text-accent" />
              </div>
              <h3 className="font-semibold text-white text-sm mb-1">{info.title}</h3>
              <p className="text-sm text-gray-200">{info.value}</p>
              <p className="text-xs text-muted mt-1">{info.sub}</p>
            </div>
          ))}
        </div>

        {/* Contact Form */}
        <div className="glass p-6">
          <h2 className="text-lg font-bold mb-4">{t('Send us a message', 'আমাদের বার্তা পাঠান')}</h2>
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-sm text-muted mb-1.5">{t('Your Name', 'আপনার নাম')}</label>
              <input
                type="text"
                className="input-field"
                placeholder={t('Enter your name', 'আপনার নাম লিখুন')}
              />
            </div>
            <div>
              <label className="block text-sm text-muted mb-1.5">{t('Email', 'ইমেইল')}</label>
              <input
                type="email"
                className="input-field"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label className="block text-sm text-muted mb-1.5">{t('Subject', 'বিষয়')}</label>
              <input
                type="text"
                className="input-field"
                placeholder={t('What is this about?', 'এটি কী বিষয়ে?')}
              />
            </div>
            <div>
              <label className="block text-sm text-muted mb-1.5">{t('Message', 'বার্তা')}</label>
              <textarea
                rows={5}
                className="input-field resize-none"
                placeholder={t('Write your message here...', 'এখানে আপনার বার্তা লিখুন...')}
              />
            </div>
            <Button type="submit" className="w-full gap-2">
              <Send size={16} />
              {t('Send Message', 'বার্তা পাঠান')}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
