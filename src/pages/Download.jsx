import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Smartphone,
  Download as DownloadIcon,
  CheckCircle,
  ArrowRight,
  CreditCard,
  Phone,
  FileText,
  Send,
  Shield,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

const Download = () => {
  const { t } = useTranslation();
  const [currentScreen, setCurrentScreen] = useState(0);

  const appScreens = [
    '/ado pay pages/2.png',
    '/ado pay pages/4.png',
    '/ado pay pages/5.png',
    '/ado pay pages/6.png',
    '/ado pay pages/9.png'
  ];

  const features = [
    {
      icon: CreditCard,
      title: 'Micro Loans',
      description: 'Quick small loans with flexible repayment options'
    },
    {
      icon: Phone,
      title: 'Buy Airtime',
      description: 'Instant airtime and data purchases for any network'
    },
    {
      icon: FileText,
      title: 'Bill Payments',
      description: 'Pay utility bills, cable TV, and internet services'
    },
    {
      icon: Send,
      title: 'Easy Transfer',
      description: 'Send money to any bank account instantly'
    },
    {
      icon: Smartphone,
      title: 'Account Management',
      description: 'View balances, track transactions in one place'
    },
    {
      icon: Shield,
      title: 'Secure & Safe',
      description: 'Bank-grade encryption and two-factor authentication'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentScreen((prev) => (prev + 1) % appScreens.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [appScreens.length]);

  const nextScreen = () => {
    setCurrentScreen((prev) => (prev + 1) % appScreens.length);
  };

  const prevScreen = () => {
    setCurrentScreen((prev) => (prev - 1 + appScreens.length) % appScreens.length);
  };

  return (
    <div className="pt-16 min-h-screen bg-white">
      {/* Hero Section with App Screenshots */}
      <div className="relative overflow-hidden bg-white">
        {/* Green Skewed Background */}
        <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-br from-green-400 via-green-500 to-emerald-600 transform skew-x-[-15deg] origin-top-right translate-x-1/4"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="z-10"
            >
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold mb-6"
              >
                MOBILE BANKING MADE EASY
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-secondary"
              >
                <span className="text-green-500">ado</span>pay
                <span className="block text-2xl md:text-3xl lg:text-4xl mt-2">
                  - Banking at your fingertips
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-lg text-gray-600 mb-8 max-w-xl"
              >
                Adopay is a mobile banking application provided by Dedebit Microfinance Institution that allows you to manage your finances on the go.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <a
                  href="https://play.google.com/store/apps/details?id=com.adopay.ado&hl=en_US&pli=1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block"
                >
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                    alt="Get it on Google Play"
                    className="h-14 hover:scale-105 transition-transform"
                  />
                </a>
              </motion.div>

              {/* Stats Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="mt-8 bg-white rounded-2xl shadow-lg p-6 max-w-xs"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <DownloadIcon className="text-green-600" size={24} />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Total Downloads</div>
                    <div className="text-2xl font-bold text-secondary">45,385</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Right - App Screenshot Carousel */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative z-20 flex justify-center lg:justify-end"
            >
              <div className="relative w-full max-w-sm">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentScreen}
                    src={appScreens[currentScreen]}
                    alt={`App Screen ${currentScreen + 1}`}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.5 }}
                    className="w-full h-auto drop-shadow-2xl"
                  />
                </AnimatePresence>

                {/* Indicators */}
                <div className="flex justify-center mt-6 space-x-2">
                  {appScreens.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentScreen(index)}
                      className={`transition-all ${
                        currentScreen === index
                          ? 'w-8 h-2 bg-green-600'
                          : 'w-2 h-2 bg-gray-300 hover:bg-gray-400'
                      } rounded-full`}
                      aria-label={`Go to screen ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-secondary mb-4">
              Everything You Need
            </h2>
            <p className="text-xl text-gray-600">
              Powerful features to manage your finances
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all"
              >
                <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center mb-4">
                  <feature.icon className="text-green-600" size={28} />
                </div>
                <h3 className="text-xl font-bold text-secondary mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20 bg-gradient-to-r from-green-600 to-emerald-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Transform Your Banking Experience?
          </h2>
          <p className="text-xl text-green-100 mb-8">
            Join thousands of satisfied users and download AdoPay today
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="https://play.google.com/store/apps/details?id=com.adopay.ado&hl=en_US&pli=1"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                alt="Get it on Google Play"
                className="h-14 hover:scale-105 transition-transform"
              />
            </a>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <button className="bg-white text-green-600 px-8 py-4 rounded-lg font-semibold flex items-center space-x-2 shadow-lg hover:shadow-xl transition-all">
                <span>Learn More</span>
                <ArrowRight size={20} />
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Download;
