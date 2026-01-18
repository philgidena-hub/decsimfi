import { useTranslation } from 'react-i18next';
import {
  Leaf,
  HeartPulse,
  Wallet,
  Home,
  GraduationCap,
  Plane,
  ShoppingCart,
  Briefcase,
  User
} from 'lucide-react';
import LoanCard from './LoanCard';

const LoansSection = () => {
  const { t } = useTranslation();

  const loans = [
    { icon: Leaf, title: t('loans.agricultural') },
    { icon: HeartPulse, title: t('loans.medical') },
    { icon: Wallet, title: t('loans.salary') },
    { icon: Home, title: t('loans.home') },
    { icon: GraduationCap, title: t('loans.education') },
    { icon: Plane, title: t('loans.holiday') },
    { icon: ShoppingCart, title: t('loans.asbeza') },
    { icon: Briefcase, title: t('loans.business') },
    { icon: User, title: t('loans.personal') },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-secondary mb-4">
            {t('loans.title')}
          </h2>
          <p className="text-xl text-gray-600">
            {t('loans.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {loans.map((loan, index) => (
            <LoanCard
              key={index}
              icon={loan.icon}
              title={loan.title}
              delay={index * 0.1}
            />
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-primary hover:bg-opacity-90 text-white px-8 py-4 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200">
            {t('loans.applyNow')}
          </button>
        </div>
      </div>
    </section>
  );
};

export default LoansSection;
