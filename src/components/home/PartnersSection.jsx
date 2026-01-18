import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Handshake } from 'lucide-react';

const PartnersSection = () => {
  const { t } = useTranslation();

  const partners = [
    {
      name: "Coopbank Ethiopia",
      logo: "/partners/Coopbank-Logo-Ethiopia.svg",
      description: "Cooperative Bank of Oromia"
    },
    {
      name: "Temenos",
      logo: "/partners/temnos.png",
      description: "Banking Software Solutions"
    },
    {
      name: "Partner 1",
      logo: "/partners/111.png",
      description: "Financial Technology Partner"
    },
    {
      name: "Partner 2",
      logo: "/partners/222.png",
      description: "Digital Banking Solutions"
    },
    {
      name: "Red Hat",
      logo: "/partners/redhat.png",
      description: "Enterprise Technology Solutions"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="w-16 h-16 bg-primary bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <Handshake className="text-primary" size={32} />
          </motion.div>
          <h2 className="text-4xl font-bold text-secondary mb-4">
            Our Partners
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Working with industry leaders to deliver exceptional financial services
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 items-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {partners.map((partner, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
              className="group"
            >
              <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 h-32 flex items-center justify-center">
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="max-w-full max-h-20 w-auto h-auto object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.parentElement.innerHTML = `<div class="text-gray-400 text-sm font-semibold">${partner.name}</div>`;
                  }}
                />
              </div>
              <p className="text-center text-xs text-gray-500 mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {partner.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <div className="inline-block bg-gradient-to-r from-secondary to-dark text-white px-8 py-4 rounded-full">
            <p className="text-lg font-semibold">
              Trusted by leading financial institutions and technology providers worldwide
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PartnersSection;
