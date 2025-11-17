import { GraduationCap, Mail, Phone, MapPin } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export const Footer = () => {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo & Description */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <GraduationCap className="h-8 w-8" />
              <span className="font-bold text-xl">ICAR</span>
            </div>
            <p className="text-primary-foreground/80 text-sm">
              {t(
                'Platformă educațională și psihologică dedicată dezvoltării tinerilor prin cunoaștere și performanță.',
                'Образовательная и психологическая платформа, посвященная развитию молодежи через знания и достижения.'
              )}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">{t('Legături rapide', 'Быстрые ссылки')}</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li><a href="/noutati" className="hover:text-primary-foreground">{t('Noutăți', 'Новости')}</a></li>
              <li><a href="/concursuri" className="hover:text-primary-foreground">{t('Concursuri', 'Конкурсы')}</a></li>
              <li><a href="/rezultate" className="hover:text-primary-foreground">{t('Rezultate', 'Результаты')}</a></li>
              <li><a href="/despre" className="hover:text-primary-foreground">{t('Despre noi', 'О нас')}</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold mb-4">{t('Contact', 'Контакт')}</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>contact@icar.md</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>+373 22 XXX XXX</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>{t('Chișinău, Republica Moldova', 'Кишинев, Республика Молдова')}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-sm text-primary-foreground/60">
          <p>© {currentYear} ICAR. {t('Toate drepturile rezervate.', 'Все права защищены.')}</p>
        </div>
      </div>
    </footer>
  );
};
