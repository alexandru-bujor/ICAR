import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, GraduationCap } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from './ui/button';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { language, setLanguage, t } = useLanguage();

  const navItems = [
    { path: '/', label: t('Acasă', 'Главная') },
    { path: '/noutati', label: t('Noutăți', 'Новости') },
    { path: '/concursuri', label: t('Concursuri', 'Конкурсы') },
    { path: '/rezultate', label: t('Rezultate', 'Результаты') },
    { path: '/despre', label: t('Despre', 'О нас') },
    { path: '/contact', label: t('Contact', 'Контакт') },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-primary shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 text-primary-foreground">
            <GraduationCap className="h-8 w-8" />
            <span className="font-bold text-xl">ICAR</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive(item.path)
                    ? 'bg-primary-foreground/10 text-primary-foreground'
                    : 'text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/5'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Language Switcher */}
          <div className="hidden md:flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLanguage('ro')}
              className={language === 'ro' ? 'bg-primary-foreground/10 text-primary-foreground' : 'text-primary-foreground/80'}
            >
              RO
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLanguage('ru')}
              className={language === 'ru' ? 'bg-primary-foreground/10 text-primary-foreground' : 'text-primary-foreground/80'}
            >
              RU
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-primary-foreground p-2"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-2 rounded-md text-sm font-medium ${
                  isActive(item.path)
                    ? 'bg-primary-foreground/10 text-primary-foreground'
                    : 'text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/5'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="flex gap-2 px-4 mt-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setLanguage('ro');
                  setIsOpen(false);
                }}
                className={language === 'ro' ? 'bg-primary-foreground/10' : ''}
              >
                RO
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setLanguage('ru');
                  setIsOpen(false);
                }}
                className={language === 'ru' ? 'bg-primary-foreground/10' : ''}
              >
                RU
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
