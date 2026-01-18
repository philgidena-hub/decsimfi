import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Menu, X, Globe, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NavbarEnhanced = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const { t, i18n } = useTranslation();
  const dropdownRef = useRef(null);

  const languages = [
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'am', name: 'አማርኛ', flag: '🇪🇹' },
    { code: 'ti', name: 'ትግርኛ', flag: '🇪🇷' }
  ];

  const toggleLanguage = () => {
    const currentIndex = languages.findIndex(lang => lang.code === i18n.language);
    const nextIndex = (currentIndex + 1) % languages.length;
    i18n.changeLanguage(languages[nextIndex].code);
  };

  const currentLanguage = languages.find(lang => lang.code === i18n.language) || languages[0];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setActiveDropdown(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinks = [
    { name: t('nav.home'), path: '/' },
    {
      name: t('nav.about'),
      hasDropdown: true,
      items: [
        { name: t('nav.aboutDecsi'), path: '/about' },
        { name: t('nav.visionMissionValues'), path: '/about/vision' },
        { name: t('nav.boardOfDirectors'), path: '/about/board' },
        { name: t('nav.executiveManagement'), path: '/about/management' },
        { name: t('nav.organizationalStructure'), path: '/about/structure' },
        { name: t('nav.founders'), path: '/about/founders' }
      ]
    },
    {
      name: t('nav.services'),
      hasDropdown: true,
      items: [
        { name: t('nav.creditServices'), path: '/services/credit' },
        { name: t('nav.savingDeposit'), path: '/services/savings' },
        { name: t('nav.digitalTechnologies'), path: '/services/digital' },
        { name: t('nav.agentServices'), path: '/services/agent' }
      ]
    },
    { name: t('nav.loans'), path: '/loans' },
    { name: t('nav.faq'), path: '/faq' },
    { name: t('nav.contact'), path: '/contact' }
  ];

  return (
    <nav className="bg-secondary shadow-lg fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <img
              src="/Decsmfi_logo.png"
              alt="DECSI Logo"
              className="h-12 w-auto"
            />
            <div className="hidden sm:block">
              <div className="text-xl font-bold text-white">DECSI</div>
              <div className="text-xs text-gray-300">Microfinance Institution</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6" ref={dropdownRef}>
            {navLinks.map((link, index) => (
              <div key={index} className="relative">
                {link.hasDropdown ? (
                  <div>
                    <button
                      onClick={() => setActiveDropdown(activeDropdown === index ? null : index)}
                      className="text-white hover:text-primary transition-colors duration-200 flex items-center space-x-1 py-2"
                    >
                      <span>{link.name}</span>
                      <motion.div
                        animate={{ rotate: activeDropdown === index ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ChevronDown size={16} />
                      </motion.div>
                    </button>

                    <AnimatePresence>
                      {activeDropdown === index && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-xl py-2 z-50"
                        >
                          {link.items.map((item, itemIndex) => (
                            <Link
                              key={itemIndex}
                              to={item.path}
                              onClick={() => setActiveDropdown(null)}
                              className="block px-4 py-2 text-secondary hover:bg-gray-100 hover:text-primary transition-colors duration-200"
                            >
                              {item.name}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    to={link.path}
                    className="text-white hover:text-primary transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                )}
              </div>
            ))}

            {/* Language Switcher */}
            <button
              onClick={toggleLanguage}
              className="flex items-center space-x-2 text-white hover:text-primary transition-colors duration-200 bg-white bg-opacity-10 px-3 py-2 rounded-lg"
              aria-label="Toggle language"
            >
              <Globe size={18} />
              <span className="text-sm font-medium">{currentLanguage.flag} {currentLanguage.code.toUpperCase()}</span>
            </button>

            {/* Download Button */}
            <Link
              to="/download"
              className="bg-primary text-white px-6 py-2.5 rounded-lg hover:bg-opacity-90 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl"
            >
              {t('nav.download')}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center space-x-3">
            <button
              onClick={toggleLanguage}
              className="text-white hover:text-primary p-2"
              aria-label="Toggle language"
            >
              <Globe size={20} />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-primary p-2"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden pb-4 overflow-hidden"
            >
              {navLinks.map((link, index) => (
                <div key={index} className="border-t border-gray-700 pt-2 pb-2">
                  {link.hasDropdown ? (
                    <div>
                      <button
                        onClick={() => setActiveDropdown(activeDropdown === index ? null : index)}
                        className="w-full text-left text-white hover:text-primary py-2 flex items-center justify-between"
                      >
                        <span>{link.name}</span>
                        <ChevronDown
                          size={16}
                          className={`transform transition-transform ${activeDropdown === index ? 'rotate-180' : ''}`}
                        />
                      </button>
                      <AnimatePresence>
                        {activeDropdown === index && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="pl-4 overflow-hidden"
                          >
                            {link.items.map((item, itemIndex) => (
                              <Link
                                key={itemIndex}
                                to={item.path}
                                className="block text-gray-300 hover:text-primary py-2 text-sm"
                                onClick={() => {
                                  setIsOpen(false);
                                  setActiveDropdown(null);
                                }}
                              >
                                {item.name}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link
                      to={link.path}
                      className="block text-white hover:text-primary py-2"
                      onClick={() => setIsOpen(false)}
                    >
                      {link.name}
                    </Link>
                  )}
                </div>
              ))}
              <Link
                to="/download"
                className="block bg-primary text-white px-4 py-3 rounded-lg hover:bg-opacity-90 transition-all duration-200 mt-4 text-center font-semibold"
                onClick={() => setIsOpen(false)}
              >
                {t('nav.download')}
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default NavbarEnhanced;
