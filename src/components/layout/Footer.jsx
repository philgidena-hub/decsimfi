import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold text-primary mb-4">DECSI</h3>
            <p className="text-gray-300 mb-4">{t('footer.aboutText')}</p>
            <div className="flex space-x-4">
              <a
                href="https://facebook.com/decsimfi"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-primary transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://twitter.com/decsimfi"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-primary transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">{t('footer.quickLinks')}</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-primary transition-colors">
                  {t('nav.home')}
                </Link>
              </li>
              <li>
                <Link to="/features" className="text-gray-300 hover:text-primary transition-colors">
                  {t('nav.features')}
                </Link>
              </li>
              <li>
                <Link to="/loans" className="text-gray-300 hover:text-primary transition-colors">
                  {t('nav.loans')}
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-primary transition-colors">
                  {t('nav.about')}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">{t('footer.services')}</h4>
            <ul className="space-y-2">
              <li className="text-gray-300">{t('features.transfer.title')}</li>
              <li className="text-gray-300">{t('features.airtime.title')}</li>
              <li className="text-gray-300">{t('features.bills.title')}</li>
              <li className="text-gray-300">{t('features.account.title')}</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">{t('footer.connect')}</h4>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2 text-gray-300">
                <MapPin size={18} className="text-primary" />
                <span>{t('contact.addressText')}</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-300">
                <Phone size={18} className="text-primary" />
                <span>+251 123 456 789</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-300">
                <Mail size={18} className="text-primary" />
                <span>info@decsimfi.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} DECSI Microfinance. {t('footer.rights')}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
