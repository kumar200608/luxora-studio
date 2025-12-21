import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';

export function Footer() {
  const { t, language, setLanguage } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="font-serif text-3xl tracking-widest">
              LUXORA
            </Link>
            <p className="mt-6 text-primary-foreground/70 max-w-md leading-relaxed">
              {t('footer.tagline')}
            </p>
            <p className="mt-4 text-sm text-primary-foreground/50">
              {t('footer.privacy')}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-sm tracking-wider uppercase mb-6">Navigation</h4>
            <nav className="flex flex-col space-y-3">
              <Link to="/services" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors duration-300">
                {t('nav.services')}
              </Link>
              <Link to="/portfolio" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors duration-300">
                {t('nav.portfolio')}
              </Link>
              <Link to="/budget-guide" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors duration-300">
                {t('nav.budget')}
              </Link>
              <Link to="/booking" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors duration-300">
                {t('nav.booking')}
              </Link>
              <Link to="/about" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors duration-300">
                {t('nav.about')}
              </Link>
              <Link to="/contact" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors duration-300">
                {t('nav.contact')}
              </Link>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm tracking-wider uppercase mb-6">Contact</h4>
            <div className="space-y-3 text-primary-foreground/70">
              <p>Chennai, Tamil Nadu</p>
              <p>India</p>
              <a href="tel:+919790319640" className="block hover:text-primary-foreground transition-colors duration-300">
                +91 97903 19640
              </a>
              <a href="tel:+919003672214" className="block hover:text-primary-foreground transition-colors duration-300">
                +91 90036 72214
              </a>
              <a href="mailto:luxora.tn@gmail.com" className="block hover:text-primary-foreground transition-colors duration-300">
                luxora.tn@gmail.com
              </a>
            </div>

            {/* Language Toggle */}
            <div className="mt-8 flex items-center space-x-3">
              <button
                onClick={() => setLanguage('en')}
                className={`text-sm transition-colors duration-300 ${language === 'en' ? 'text-primary-foreground' : 'text-primary-foreground/50'
                  }`}
              >
                EN
              </button>
              <span className="text-primary-foreground/30">|</span>
              <button
                onClick={() => setLanguage('ta')}
                className={`text-sm transition-colors duration-300 ${language === 'ta' ? 'text-primary-foreground' : 'text-primary-foreground/50'
                  }`}
              >
                தமிழ்
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-primary-foreground/10">
          <p className="text-sm text-primary-foreground/50">
            &copy; {currentYear} Luxora. {t('footer.rights')}
          </p>
        </div>
      </div>
    </footer>
  );
}
