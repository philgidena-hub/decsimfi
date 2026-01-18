import { useTranslation } from 'react-i18next';
import { Target, Users, Award, TrendingUp } from 'lucide-react';

const About = () => {
  const { t } = useTranslation();

  const stats = [
    { icon: Users, value: '500K+', label: 'Active Customers' },
    { icon: Award, value: '15+', label: 'Years of Service' },
    { icon: TrendingUp, value: '99.9%', label: 'Uptime' },
    { icon: Target, value: '50+', label: 'Branches' },
  ];

  return (
    <div className="pt-16 min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-secondary to-dark text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">{t('about.title')}</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            {t('about.description')}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-2xl transition-shadow duration-300"
            >
              <div className="flex items-center justify-center w-16 h-16 bg-primary bg-opacity-10 rounded-full mx-auto mb-4">
                <stat.icon className="text-primary" size={32} />
              </div>
              <div className="text-4xl font-bold text-secondary mb-2">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 lg:p-12">
          <h2 className="text-3xl font-bold text-secondary mb-6">Our Story</h2>
          <div className="space-y-4 text-gray-600 leading-relaxed">
            <p>
              DECSI (Dedebit Credit and Savings Institution) was established with a vision to provide accessible and
              reliable financial services to the people of Ethiopia. Starting as a small microfinance institution, we
              have grown to become one of the leading financial service providers in the region.
            </p>
            <p>
              Our commitment to excellence and customer satisfaction has driven us to continuously innovate and expand
              our services. Today, we serve over 500,000 customers across Ethiopia, offering a comprehensive range of
              banking and microfinance products designed to meet the diverse needs of our community.
            </p>
            <p>
              We believe in empowering individuals and businesses through financial inclusion. Our digital banking
              platform, AdoPay, brings modern banking services to your fingertips, making it easier than ever to
              manage your finances, apply for loans, and achieve your financial goals.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-secondary mb-3">Our Mission</h3>
              <p className="text-gray-600">
                To provide accessible, reliable, and innovative financial services that empower individuals and
                businesses to achieve their financial goals.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-secondary mb-3">Our Vision</h3>
              <p className="text-gray-600">
                To be the leading microfinance institution in Ethiopia, known for excellence in service delivery and
                customer satisfaction.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-secondary mb-3">Our Values</h3>
              <p className="text-gray-600">
                Integrity, customer focus, innovation, excellence, and commitment to financial inclusion for all.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
