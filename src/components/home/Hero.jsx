import { useTranslation } from 'react-i18next';
import { ArrowRight, Download } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  const { t } = useTranslation();

  return (
    <section className="relative bg-gradient-to-br from-secondary via-dark to-secondary text-white pt-24 pb-16 overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-primary rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-primary rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              {t('hero.title')}
            </h1>
            <p className="text-xl sm:text-2xl text-gray-300 mb-8">
              {t('hero.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                to="/contact"
                className="bg-primary hover:bg-opacity-90 text-white px-8 py-4 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                <span>{t('hero.cta')}</span>
                <ArrowRight size={20} />
              </Link>
              <Link
                to="/features"
                className="bg-white bg-opacity-10 hover:bg-opacity-20 text-white px-8 py-4 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-all duration-200 backdrop-blur-sm"
              >
                <span>{t('hero.learnMore')}</span>
              </Link>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md">
              <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-3xl p-8 shadow-2xl">
                <div className="space-y-4">
                  <div className="bg-primary bg-opacity-20 rounded-2xl p-6 backdrop-blur-sm">
                    <h3 className="text-xl font-semibold mb-2">{t('features.transfer.title')}</h3>
                    <p className="text-gray-200 text-sm">{t('features.transfer.description')}</p>
                  </div>
                  <div className="bg-primary bg-opacity-20 rounded-2xl p-6 backdrop-blur-sm">
                    <h3 className="text-xl font-semibold mb-2">{t('features.security.title')}</h3>
                    <p className="text-gray-200 text-sm">{t('features.security.description')}</p>
                  </div>
                  <div className="bg-primary bg-opacity-20 rounded-2xl p-6 backdrop-blur-sm">
                    <h3 className="text-xl font-semibold mb-2">{t('features.account.title')}</h3>
                    <p className="text-gray-200 text-sm">{t('features.account.description')}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
