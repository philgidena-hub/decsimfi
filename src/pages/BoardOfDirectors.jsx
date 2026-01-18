import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Users, Award, Building2 } from 'lucide-react';

const BoardOfDirectors = () => {
  const { t } = useTranslation();

  const boardMembers = [
    {
      name: "Ato Teklewoini Assefa",
      position: "Chairperson",
      image: "/board members/Ato Teklewoini Assefa.jpeg",
      bio: "Ato Teklewoini brings over 25 years of experience in banking and financial services across Ethiopia, providing strategic leadership and governance."
    },
    {
      name: "Assefa Sisay",
      position: "Vice Chairperson",
      image: "/board members/Assefa Sisay.jpg",
      bio: "Assefa Sisay has extensive experience in microfinance operations, strategic planning, and organizational development."
    },
    {
      name: "Mihret Beyene",
      position: "Board Member",
      image: "/board members/Mihret Beyene.jpg",
      bio: "Mihret Beyene specializes in financial regulation, compliance, and risk management with over 20 years of experience in the banking sector."
    },
    {
      name: "Rigibe Abraha",
      position: "Board Member",
      image: "/board members/Rigibe Abraha.jpg",
      bio: "Rigibe Abraha is an expert in agricultural finance, rural development initiatives, and inclusive financial services."
    },
    {
      name: "Hialemiceal Tekle",
      position: "Board Member",
      image: "/board members/Hialemiceal Tekle.jpg",
      bio: "Hialemiceal Tekle has a distinguished career in economics, financial policy development, and strategic business planning."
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
            <Users size={40} />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-bold mb-6"
          >
            {t('nav.boardOfDirectors')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-300 max-w-3xl mx-auto"
          >
            Experienced leaders guiding DECSI's strategic vision and governance
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-3xl shadow-xl p-8 md:p-12 mb-16"
        >
          <h2 className="text-3xl font-bold text-secondary mb-6">Leadership & Governance</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-4">
            Our Board of Directors comprises distinguished professionals with diverse expertise in finance, banking, microfinance, and economic development. They provide strategic oversight and ensure DECSI maintains the highest standards of corporate governance.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            The Board is committed to driving sustainable growth while upholding our mission to provide accessible financial services to all Ethiopians.
          </p>
        </motion.div>

        {/* Board Members Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {boardMembers.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden group"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary via-transparent to-transparent opacity-60" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-secondary mb-2">{member.name}</h3>
                <div className="flex items-center text-primary mb-3">
                  <Award size={16} className="mr-2" />
                  <span className="font-semibold text-sm">{member.position}</span>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Committees */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-secondary to-dark rounded-3xl p-8 md:p-12 text-white"
        >
          <h2 className="text-3xl font-bold mb-8 text-center">Board Committees</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-2xl p-6">
              <div className="w-12 h-12 bg-primary bg-opacity-20 rounded-full flex items-center justify-center mb-4">
                <Building2 size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3">Audit Committee</h3>
              <p className="text-gray-200 text-sm">
                Oversees financial reporting, internal controls, and compliance with regulatory requirements.
              </p>
            </div>
            <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-2xl p-6">
              <div className="w-12 h-12 bg-primary bg-opacity-20 rounded-full flex items-center justify-center mb-4">
                <Award size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3">Risk Management Committee</h3>
              <p className="text-gray-200 text-sm">
                Identifies and manages financial, operational, and strategic risks facing the organization.
              </p>
            </div>
            <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-2xl p-6">
              <div className="w-12 h-12 bg-primary bg-opacity-20 rounded-full flex items-center justify-center mb-4">
                <Users size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3">Governance Committee</h3>
              <p className="text-gray-200 text-sm">
                Ensures adherence to best practices in corporate governance and ethical standards.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default BoardOfDirectors;
