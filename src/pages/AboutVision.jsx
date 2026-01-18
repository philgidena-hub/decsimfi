import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Target, Eye, Heart, Award } from 'lucide-react';

const AboutVision = () => {
  const { t } = useTranslation();

  const values = [
    {
      icon: Heart,
      title: "Integrity",
      description: "We uphold the highest standards of integrity in all our actions and maintain transparency in our operations."
    },
    {
      icon: Target,
      title: "Customer Focus",
      description: "Our customers are at the heart of everything we do. We strive to understand and meet their financial needs."
    },
    {
      icon: Award,
      title: "Excellence",
      description: "We are committed to excellence in service delivery and continuously improve our processes and products."
    },
    {
      icon: Eye,
      title: "Innovation",
      description: "We embrace innovation and technology to provide modern banking solutions that meet evolving customer needs."
    }
  ];

  return (
    <div className="pt-16 min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-secondary to-dark text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-bold mb-6"
          >
            {t('nav.visionMissionValues')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-300 max-w-3xl mx-auto"
          >
            Guiding principles that drive our commitment to excellence
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Vision */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-3xl shadow-xl p-8 md:p-12 mb-12"
        >
          <div className="flex items-center mb-6">
            <div className="w-16 h-16 bg-primary bg-opacity-10 rounded-2xl flex items-center justify-center mr-4">
              <Eye className="text-primary" size={32} />
            </div>
            <h2 className="text-3xl font-bold text-secondary">{t('about.vision')}</h2>
          </div>
          <p className="text-xl text-gray-700 leading-relaxed">
            {t('about.visionText')}
          </p>
          <p className="text-lg text-gray-600 mt-4">
            We envision a future where every Ethiopian has access to quality financial services that empower them to achieve their dreams and contribute to the nation's economic growth.
          </p>
        </motion.div>

        {/* Mission */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-3xl shadow-xl p-8 md:p-12 mb-12"
        >
          <div className="flex items-center mb-6">
            <div className="w-16 h-16 bg-primary bg-opacity-10 rounded-2xl flex items-center justify-center mr-4">
              <Target className="text-primary" size={32} />
            </div>
            <h2 className="text-3xl font-bold text-secondary">{t('about.mission')}</h2>
          </div>
          <p className="text-xl text-gray-700 leading-relaxed">
            {t('about.missionText')}
          </p>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-primary rounded-full mt-2" />
              <p className="text-gray-600">Provide accessible financial services to all segments of society</p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-primary rounded-full mt-2" />
              <p className="text-gray-600">Foster financial inclusion and economic empowerment</p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-primary rounded-full mt-2" />
              <p className="text-gray-600">Deliver innovative and customer-centric solutions</p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-primary rounded-full mt-2" />
              <p className="text-gray-600">Maintain the highest standards of service excellence</p>
            </div>
          </div>
        </motion.div>

        {/* Values */}
        <div className="mb-12">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-secondary text-center mb-12"
          >
            {t('about.values')}
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl shadow-lg p-6 text-center"
              >
                <div className="w-20 h-20 bg-primary bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="text-primary" size={36} />
                </div>
                <h3 className="text-xl font-bold text-secondary mb-3">{value.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Image Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-secondary to-dark rounded-3xl overflow-hidden shadow-2xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="p-12 text-white flex flex-col justify-center">
              <h3 className="text-3xl font-bold mb-4">Our Commitment</h3>
              <p className="text-gray-200 leading-relaxed mb-6">
                At DECSI, we are committed to building lasting relationships with our customers based on trust, reliability, and mutual growth. We believe in financial inclusion for all and work tirelessly to break down barriers to financial services.
              </p>
              <p className="text-gray-200 leading-relaxed">
                Our values guide every decision we make and every service we provide, ensuring that we remain true to our mission of empowering individuals and businesses across Ethiopia.
              </p>
            </div>
            <div className="relative h-64 md:h-auto">
              <img
                src="/4-15-1-scaled.jpg"
                alt="DECSI Team"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AboutVision;
