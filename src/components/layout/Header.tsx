import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';

const navItems = [
  { key: 'nav.home', path: '/' },
  { key: 'nav.services', path: '/services' },
  { key: 'nav.portfolio', path: '/portfolio' },
  { key: 'nav.budget', path: '/budget-guide' },
  { key: 'nav.about', path: '/about' },
  { key: 'nav.contact', path: '/contact' },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        isScrolled
          ? 'bg-background/95 backdrop-blur-sm border-b border-border'
          : 'bg-transparent'
      )}
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20 lg:h-24">
          {/* Logo */}
          <Link
            to="/"
            className="font-serif text-2xl lg:text-3xl tracking-widest text-foreground"
          >
            LUXORA
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-10">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  'text-sm tracking-wider uppercase transition-colors duration-300 gold-underline',
                  location.pathname === item.path
                    ? 'text-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {t(item.key)}
              </Link>
            ))}
          </nav>

          {/* Right Side: Language Toggle + CTA */}
          <div className="hidden lg:flex items-center space-x-8">
            {/* Language Toggle */}
            <div className="flex items-center space-x-2 text-sm">
              <button
                onClick={() => setLanguage('en')}
                className={cn(
                  'transition-colors duration-300',
                  language === 'en'
                    ? 'text-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                EN
              </button>
              <span className="text-muted-foreground">|</span>
              <button
                onClick={() => setLanguage('ta')}
                className={cn(
                  'transition-colors duration-300',
                  language === 'ta'
                    ? 'text-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                தமிழ்
              </button>
            </div>

            {/* Book CTA */}
            <Link
              to="/booking"
              className="text-sm tracking-wider uppercase border border-foreground px-6 py-3 hover:bg-foreground hover:text-background transition-all duration-300"
            >
              {t('nav.booking')}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2"
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          'lg:hidden fixed inset-0 top-20 bg-background transition-all duration-500',
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        )}
      >
        <nav className="container mx-auto px-6 py-8 flex flex-col space-y-6">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                'text-lg tracking-wider uppercase transition-colors duration-300',
                location.pathname === item.path
                  ? 'text-foreground'
                  : 'text-muted-foreground'
              )}
            >
              {t(item.key)}
            </Link>
          ))}

          <div className="pt-6 border-t border-border">
            <Link
              to="/booking"
              className="inline-block text-sm tracking-wider uppercase border border-foreground px-6 py-3 hover:bg-foreground hover:text-background transition-all duration-300"
            >
              {t('nav.booking')}
            </Link>
          </div>

          {/* Language Toggle Mobile */}
          <div className="flex items-center space-x-4 pt-4">
            <button
              onClick={() => setLanguage('en')}
              className={cn(
                'text-sm transition-colors duration-300',
                language === 'en'
                  ? 'text-foreground'
                  : 'text-muted-foreground'
              )}
            >
              English
            </button>
            <span className="text-muted-foreground">|</span>
            <button
              onClick={() => setLanguage('ta')}
              className={cn(
                'text-sm transition-colors duration-300',
                language === 'ta'
                  ? 'text-foreground'
                  : 'text-muted-foreground'
              )}
            >
              தமிழ்
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
