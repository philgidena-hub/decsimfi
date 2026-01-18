import { useTranslation } from 'react-i18next';
import {
  ArrowRightLeft,
  Smartphone,
  CreditCard,
  PieChart,
  FileText,
  Shield
} from 'lucide-react';
import FeatureCard from './FeatureCard';

const FeaturesSection = () => {
  const { t } = useTranslation();

  const features = [
    {
      icon: ArrowRightLeft,
      title: t('features.transfer.title'),
      description: t('features.transfer.description'),
    },
    {
      icon: Smartphone,
      title: t('features.airtime.title'),
      description: t('features.airtime.description'),
    },
    {
      icon: CreditCard,
      title: t('features.bills.title'),
      description: t('features.bills.description'),
    },
    {
      icon: PieChart,
      title: t('features.account.title'),
      description: t('features.account.description'),
    },
    {
      icon: FileText,
      title: t('features.statements.title'),
      description: t('features.statements.description'),
    },
    {
      icon: Shield,
      title: t('features.security.title'),
      description: t('features.security.description'),
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-secondary mb-4">
            {t('features.title')}
          </h2>
          <p className="text-xl text-gray-600">
            {t('features.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
