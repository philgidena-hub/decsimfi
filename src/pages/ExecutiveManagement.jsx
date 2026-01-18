import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Briefcase, Mail, Phone } from 'lucide-react';

const ExecutiveManagement = () => {
  const { t } = useTranslation();

  const executives = [
    {
      name: "Mulugeta Brhane Gebremedhin",
      position: "Chief Executive Officer (CEO)",
      image: "https://decsimfi.com/wp-content/uploads/2023/11/Mulugeta-Brhane-Gebremedhin-CEO-scaled.jpg",
      email: "ceo@decsimfi.com",
      bio: "Mulugeta Brhane leads DECSI with over 20 years of experience in banking and microfinance. Under his leadership, DECSI has expanded its reach to over 500,000 customers across Ethiopia."
    },
    {
      name: "Ato Teklay Gebru",
      position: "Chief Operating Officer (COO)",
      image: "/p04.jpg",
      email: "coo@decsimfi.com",
      bio: "Ato Teklay oversees all operational aspects of DECSI, ensuring efficient service delivery and customer satisfaction across all branches."
    },
    {
      name: "W/ro Hiwot Kidane",
      position: "Chief Financial Officer (CFO)",
      image: "/p05.jpg",
      email: "cfo@decsimfi.com",
      bio: "W/ro Hiwot manages DECSI's financial strategy, ensuring fiscal responsibility and sustainable growth while maintaining regulatory compliance."
    },
    {
      name: "Ato Yohannes Mehari",
      position: "Chief Technology Officer (CTO)",
      image: "/p06.jpg",
      email: "cto@decsimfi.com",
      bio: "Ato Yohannes drives DECSI's digital transformation, implementing innovative technologies to enhance customer experience and operational efficiency."
    },
    {
      name: "W/ro Senait Tesfay",
      position: "Chief Risk Officer (CRO)",
      image: "/p04.jpg",
      email: "cro@decsimfi.com",
      bio: "W/ro Senait manages enterprise-wide risk assessment and mitigation strategies, ensuring DECSI's stability and resilience."
    },
    {
      name: "Ato Abraha Hagos",
      position: "Chief Credit Officer (CCO)",
      image: "/p05.jpg",
      email: "cco@decsimfi.com",
      bio: "Ato Abraha oversees DECSI's loan portfolio, credit policies, and lending operations, ensuring responsible and inclusive lending practices."
    }
  ];

  return (
    <div className="pt-16 min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-secondary to-dark text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-20 h-20 bg-primary bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <Briefcase size={40} />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-bold mb-6"
          >
            {t('nav.executiveManagement')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-300 max-w-3xl mx-auto"
          >
            Dedicated professionals driving DECSI's mission and operational excellence
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* CEO Spotlight */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-3xl shadow-2xl overflow-hidden mb-16"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="relative h-96 lg:h-auto">
              <img
                src={executives[0].image}
                alt={executives[0].name}
                className="w-full h-full object-cover"
                onError={(e) => { e.target.src = '/p04.jpg'; }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary via-transparent to-transparent opacity-40" />
            </div>
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <div className="inline-block bg-primary px-4 py-2 rounded-full text-white text-sm font-semibold mb-4">
                Leadership
              </div>
              <h2 className="text-4xl font-bold text-secondary mb-2">{executives[0].name}</h2>
              <p className="text-xl text-primary font-semibold mb-6">{executives[0].position}</p>
              <p className="text-gray-700 leading-relaxed mb-6">{executives[0].bio}</p>
              <div className="flex flex-col space-y-2">
                <a href={`mailto:${executives[0].email}`} className="flex items-center text-gray-600 hover:text-primary transition-colors">
                  <Mail size={18} className="mr-2" />
                  {executives[0].email}
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Other Executives */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {executives.slice(1).map((executive, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden group"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={executive.image}
                  alt={executive.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary via-transparent to-transparent opacity-60" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-secondary mb-2">{executive.name}</h3>
                <p className="text-primary font-semibold text-sm mb-3">{executive.position}</p>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">{executive.bio}</p>
                <a
                  href={`mailto:${executive.email}`}
                  className="flex items-center text-sm text-gray-500 hover:text-primary transition-colors"
                >
                  <Mail size={16} className="mr-2" />
                  {executive.email}
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExecutiveManagement;
