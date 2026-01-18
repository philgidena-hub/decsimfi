import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ArrowRight } from 'lucide-react';

const LoanCard = ({ icon: Icon, title, delay = 0 }) => {
  const { t } = useTranslation();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay }}
      viewport={{ once: true }}
      className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300 group cursor-pointer"
    >
      <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary to-red-400 rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
        <Icon className="text-white" size={28} />
      </div>
      <h3 className="text-lg font-semibold text-secondary mb-4">{title}</h3>
      <div className="flex items-center text-primary font-medium group-hover:gap-2 transition-all duration-300">
        <span className="text-sm">{t('loans.learnMore')}</span>
        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
      </div>
    </motion.div>
  );
};

export default LoanCard;
