import { useNavigate } from 'react-router-dom';
import { Target, Heart, Users, TrendingUp, Package, Headphones, Zap, CheckCircle2, Eye, BarChart3, Shield, Globe } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export default function OverOns() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-r from-yopex-blue to-yopex-blue-light py-16 px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-white text-5xl font-bold mb-6">{t.aboutUs.title}</h1>
          <p className="text-white text-2xl">
            {t.aboutUs.intro}
          </p>
        </div>
      </section>

      <section className="py-16 px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">{t.aboutUs.mission.title}</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            {t.aboutUs.mission.content}
          </p>
        </div>
      </section>

      <section className="py-16 px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">{t.aboutUs.vision.title}</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            {t.aboutUs.vision.content}
          </p>
        </div>
      </section>

      <section className="py-16 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">{t.aboutUs.values.title}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-gray-50 p-8 rounded-xl border-l-4 border-yopex-green">
              <h3 className="font-bold text-gray-900 text-xl mb-2">{t.aboutUs.values.reliability}</h3>
              <p className="text-gray-700">
                {t.aboutUs.values.reliabilityDesc}
              </p>
            </div>
            <div className="bg-gray-50 p-8 rounded-xl border-l-4 border-yopex-green">
              <h3 className="font-bold text-gray-900 text-xl mb-2">{t.aboutUs.values.flexibility}</h3>
              <p className="text-gray-700">
                {t.aboutUs.values.flexibilityDesc}
              </p>
            </div>
            <div className="bg-gray-50 p-8 rounded-xl border-l-4 border-yopex-green">
              <h3 className="font-bold text-gray-900 text-xl mb-2">{t.aboutUs.values.innovation}</h3>
              <p className="text-gray-700">
                {t.aboutUs.values.innovationDesc}
              </p>
            </div>
            <div className="bg-gray-50 p-8 rounded-xl border-l-4 border-yopex-green">
              <h3 className="font-bold text-gray-900 text-xl mb-2">{t.aboutUs.values.partnership}</h3>
              <p className="text-gray-700">
                {t.aboutUs.values.partnershipDesc}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">{t.aboutUs.cta.question}</h2>
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <button
              onClick={() => navigate('/contact')}
              className="bg-gradient-to-r from-yopex-blue to-yopex-blue-light hover:from-yopex-blue hover:to-yopex-blue-light text-white font-bold py-6 px-12 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg text-xl min-w-[250px]"
            >
              {t.aboutUs.cta.contact}
            </button>
            <button
              onClick={() => navigate('/offerte-aanvragen')}
              className="bg-gradient-to-r from-yopex-green to-yopex-green-dark hover:from-yopex-green-light hover:to-yopex-green-dark text-white font-bold py-6 px-12 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg text-xl min-w-[250px]"
            >
              {t.aboutUs.cta.requestQuote}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
