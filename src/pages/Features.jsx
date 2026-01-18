import { useTranslation } from 'react-i18next';
import FeaturesSection from '../components/features/FeaturesSection';

const Features = () => {
  const { t } = useTranslation();

  return (
    <div className="pt-16">
      <div className="bg-gradient-to-br from-secondary to-dark text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">{t('features.title')}</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            {t('features.subtitle')}
          </p>
        </div>
      </div>
      <FeaturesSection />
    </div>
  );
};

export default Features;
