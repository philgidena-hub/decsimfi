import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import {
  Wallet,
  PiggyBank,
  Smartphone,
  Users,
  CreditCard,
  Building,
  Coins,
  TrendingUp,
  Shield,
  Clock,
  Globe,
  HeadphonesIcon
} from 'lucide-react';

const ServicesGrid = () => {
  const { t } = useTranslation();

  const services = [
    {
      icon: CreditCard,
      title: "Credit Services",
      description: "Flexible loan products for individuals and businesses",
      features: ["Business Loans", "Personal Loans", "Agricultural Loans", "Emergency Loans"],
      image: "/4-4.jpg",
      link: "/services/credit"
    },
    {
      icon: PiggyBank,
      title: "Saving & Deposit Products",
      description: "Secure savings accounts with competitive interest rates",
      features: ["Regular Savings", "Fixed Deposits", "Children's Savings", "Group Savings"],
      image: "/child-1-scaled.jpg",
      link: "/services/savings"
    },
    {
      icon: Smartphone,
      title: "Digital Technologies",
      description: "Modern digital banking solutions for convenience",
      features: ["Mobile Banking", "USSD Services", "Online Portal", "SMS Banking"],
      image: "/image-2.png",
      link: "/services/digital"
    },
    {
      icon: Users,
      title: "Agent Banking Services",
      description: "Banking services through our network of agents",
      features: ["Cash Deposits", "Withdrawals", "Transfers", "Bill Payments"],
      image: "/p01-1.jpg",
      link: "/services/agent"
    },
    {
      icon: Building,
      title: "Institutional Banking",
      description: "Comprehensive solutions for organizations",
      features: ["Payroll Services", "Bulk Payments", "Corporate Accounts", "Treasury Services"],
      image: "/4-15-1-scaled.jpg",
      link: "/services/institutional"
    },
    {
      icon: Globe,
      title: "International Services",
      description: "Global financial services and remittances",
      features: ["Money Transfer", "Foreign Exchange", "International Payments", "Remittance"],
      image: "/4-14-scaled-e1706948637493.jpg",
      link: "/services/international"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold text-secondary mb-4">
            Comprehensive Financial Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From savings to loans, digital banking to agent services - we provide everything you need for your financial success
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden group cursor-pointer"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/80 to-transparent opacity-70" />
                <div className="absolute bottom-4 left-4">
                  <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center shadow-xl">
                    <service.icon className="text-white" size={32} />
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-secondary mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {service.description}
                </p>

                <div className="space-y-2 mb-4">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center text-sm text-gray-700">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2" />
                      {feature}
                    </div>
                  ))}
                </div>

                <motion.button
                  whileHover={{ x: 5 }}
                  className="text-primary font-semibold flex items-center group-hover:gap-2 transition-all"
                >
                  Learn More
                  <span className="ml-1 group-hover:ml-2 transition-all">→</span>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Services Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 bg-gradient-to-r from-secondary to-dark rounded-3xl p-8 md:p-12 text-white"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-4">
                Why Choose DECSI?
              </h3>
              <p className="text-gray-200 mb-6">
                With over 15 years of experience, we provide reliable financial services tailored to meet the diverse needs of our customers across Ethiopia.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-start space-x-3">
                  <Shield className="text-primary flex-shrink-0" size={24} />
                  <div>
                    <div className="font-semibold">Secure & Safe</div>
                    <div className="text-sm text-gray-300">Bank-grade security</div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Clock className="text-primary flex-shrink-0" size={24} />
                  <div>
                    <div className="font-semibold">24/7 Access</div>
                    <div className="text-sm text-gray-300">Always available</div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <TrendingUp className="text-primary flex-shrink-0" size={24} />
                  <div>
                    <div className="font-semibold">Competitive Rates</div>
                    <div className="text-sm text-gray-300">Best market rates</div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <HeadphonesIcon className="text-primary flex-shrink-0" size={24} />
                  <div>
                    <div className="font-semibold">Expert Support</div>
                    <div className="text-sm text-gray-300">Dedicated team</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="hidden md:block">
              <img
                src="/slide-G-1.jpg"
                alt="DECSI Services"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesGrid;
