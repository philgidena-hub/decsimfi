import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowRight, TrendingUp, Users, Award, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const HeroCarousel = () => {
  const { t } = useTranslation();
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: '/slide-G-1.jpg',
      title: t('hero.title'),
      subtitle: t('hero.subtitle'),
      gradient: 'from-secondary/95 via-secondary/85 to-transparent'
    },
    {
      image: '/4-4.jpg',
      title: 'Your Trusted Financial Partner',
      subtitle: 'Empowering Communities Through Accessible Banking',
      gradient: 'from-dark/95 via-dark/85 to-transparent'
    },
    {
      image: '/child-1-scaled.jpg',
      title: 'Invest in Your Future',
      subtitle: 'Secure Savings & Investment Solutions',
      gradient: 'from-secondary/95 via-purple-900/85 to-transparent'
    },
    {
      image: '/tomatto.jpg',
      title: 'Supporting Agriculture',
      subtitle: 'Specialized Loans for Farmers & Agribusiness',
      gradient: 'from-green-900/95 via-secondary/85 to-transparent'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.6, -0.05, 0.01, 0.99] }
    }
  };

  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      {/* Background Slides */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 bg-black"
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${slides[currentSlide].image})`,
            }}
          />
          <div className={`absolute inset-0 bg-gradient-to-r ${slides[currentSlide].gradient}`} />

          {/* Overlay Pattern */}
          <div className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
            }}
          />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative h-full flex items-center z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                className="text-white"
              >
                <motion.div variants={itemVariants} className="mb-6">
                  <span className="inline-block bg-primary px-6 py-3 rounded-full text-sm font-semibold shadow-lg backdrop-blur-sm">
                    {t('hero.trustedBy')}
                  </span>
                </motion.div>

                <motion.h1
                  variants={itemVariants}
                  className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
                >
                  {slides[currentSlide].title}
                </motion.h1>

                <motion.p
                  variants={itemVariants}
                  className="text-xl sm:text-2xl text-gray-200 mb-10 leading-relaxed"
                >
                  {slides[currentSlide].subtitle}
                </motion.p>

                <motion.div
                  variants={itemVariants}
                  className="flex flex-col sm:flex-row gap-4 mb-12"
                >
                  <motion.div
                    whileHover={{ scale: 1.05, x: 5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Link
                      to="/contact"
                      className="group bg-primary hover:bg-opacity-90 text-white px-8 py-4 rounded-full font-semibold flex items-center justify-center space-x-2 transition-all duration-300 shadow-2xl hover:shadow-primary/50"
                    >
                      <span>{t('hero.cta')}</span>
                      <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
                    </Link>
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Link
                      to="/features"
                      className="bg-white bg-opacity-10 hover:bg-opacity-20 text-white px-8 py-4 rounded-full font-semibold flex items-center justify-center space-x-2 transition-all duration-300 backdrop-blur-md border-2 border-white border-opacity-30"
                    >
                      <span>{t('hero.learnMore')}</span>
                    </Link>
                  </motion.div>
                </motion.div>

                {/* Stats Row */}
                <motion.div
                  variants={itemVariants}
                  className="grid grid-cols-3 gap-6"
                >
                  {[
                    { icon: Users, value: '500K+', label: t('stats.customers') },
                    { icon: Award, value: '15+', label: t('stats.years') },
                    { icon: TrendingUp, value: '50+', label: t('stats.branches') }
                  ].map((stat, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ y: -5 }}
                      className="bg-white bg-opacity-10 backdrop-blur-md rounded-2xl p-4 border border-white border-opacity-20"
                    >
                      <stat.icon className="text-primary mb-2" size={28} />
                      <div className="text-2xl font-bold">{stat.value}</div>
                      <div className="text-sm text-gray-300">{stat.label}</div>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            </AnimatePresence>

            {/* Right - Floating Info Cards */}
            <div className="hidden lg:block relative h-[600px]">
              <motion.div
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.5 }}
                className="absolute top-0 right-0 w-80"
              >
                <motion.div
                  animate={{
                    y: [0, -20, 0],
                    rotate: [0, 2, 0]
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="bg-white bg-opacity-10 backdrop-blur-xl rounded-3xl p-8 border border-white border-opacity-20 shadow-2xl"
                >
                  <div className="text-white">
                    <div className="text-5xl font-bold mb-2">98.5%</div>
                    <div className="text-lg text-gray-200">Loan Approval Rate</div>
                    <div className="mt-4 h-2 bg-white bg-opacity-20 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: '98.5%' }}
                        transition={{ duration: 2, delay: 1 }}
                        className="h-full bg-primary rounded-full"
                      />
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.7 }}
                className="absolute bottom-0 right-20 w-72"
              >
                <motion.div
                  animate={{
                    y: [0, 15, 0],
                    rotate: [0, -2, 0]
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1
                  }}
                  className="bg-white bg-opacity-10 backdrop-blur-xl rounded-3xl p-6 border border-white border-opacity-20 shadow-2xl"
                >
                  <div className="flex items-center justify-between text-white">
                    <div>
                      <div className="text-sm text-gray-300 mb-1">Quick Process</div>
                      <div className="text-3xl font-bold">3-5 Days</div>
                    </div>
                    <div className="w-16 h-16 bg-primary bg-opacity-20 rounded-full flex items-center justify-center">
                      <TrendingUp className="text-primary" size={32} />
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <div className="absolute bottom-8 right-8 flex items-center space-x-4 z-20">
        <motion.button
          whileHover={{ scale: 1.1, x: -2 }}
          whileTap={{ scale: 0.9 }}
          onClick={prevSlide}
          className="w-14 h-14 bg-white bg-opacity-10 backdrop-blur-md hover:bg-opacity-20 rounded-full flex items-center justify-center transition-all border border-white border-opacity-30"
          aria-label="Previous slide"
        >
          <ChevronLeft className="text-white" size={28} />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1, x: 2 }}
          whileTap={{ scale: 0.9 }}
          onClick={nextSlide}
          className="w-14 h-14 bg-white bg-opacity-10 backdrop-blur-md hover:bg-opacity-20 rounded-full flex items-center justify-center transition-all border border-white border-opacity-30"
          aria-label="Next slide"
        >
          <ChevronRight className="text-white" size={28} />
        </motion.button>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`transition-all duration-300 ${
              currentSlide === index
                ? 'w-12 h-3 bg-primary'
                : 'w-3 h-3 bg-white bg-opacity-50 hover:bg-opacity-75'
            } rounded-full`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-8 text-white text-sm flex flex-col items-center space-y-2 z-20"
      >
        <span className="opacity-70">Scroll Down</span>
        <div className="w-6 h-10 border-2 border-white border-opacity-50 rounded-full flex items-start justify-center p-2">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-1.5 bg-white rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroCarousel;
