import { useNavigate } from 'react-router-dom';
import { ArrowLeft, TrendingUp, Users, Shield, Clock, Sparkles, Target } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export default function WaaromYOPEX() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-r from-yopex-blue to-yopex-blue-light py-8 px-8">
        <div className="max-w-7xl mx-auto">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-white hover:text-yopex-gold transition-colors mb-6"
          >
            <ArrowLeft className="w-5 h-5" />
            {t.services.backToHome}
          </button>
          <h1 className="text-white text-4xl font-bold">{t.whyYOPEX.title}</h1>
          <p className="text-white text-lg mt-4 max-w-3xl">
            {t.whyYOPEX.subtitle}
          </p>
        </div>
      </section>

      <section className="py-16 px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              {t.whyYOPEX.intro1}
            </p>

            <div className="bg-gradient-to-br from-amber-50 to-orange-50 border-l-4 border-amber-500 p-6 rounded-r-xl my-8">
              <p className="text-gray-800 leading-relaxed">
                {t.whyYOPEX.highlight}
              </p>
            </div>

            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              {t.whyYOPEX.intro2}
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="rounded-xl overflow-hidden shadow-lg">
              <img
                src="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Team samenwerking"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">{t.whyYOPEX.section1Title}</h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                {t.whyYOPEX.section1Text1}
              </p>
              <p className="text-gray-700 leading-relaxed">
                {t.whyYOPEX.section1Text2}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">{t.whyYOPEX.section2Title}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow border border-gray-100">
              <TrendingUp className="w-12 h-12 text-yopex-green mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">{t.whyYOPEX.benefit1Title}</h3>
              <p className="text-gray-700">
                {t.whyYOPEX.benefit1Desc}
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow border border-gray-100">
              <Clock className="w-12 h-12 text-yopex-green mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">{t.whyYOPEX.benefit2Title}</h3>
              <p className="text-gray-700">
                {t.whyYOPEX.benefit2Desc}
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow border border-gray-100">
              <Users className="w-12 h-12 text-yopex-green mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">{t.whyYOPEX.benefit3Title}</h3>
              <p className="text-gray-700">
                {t.whyYOPEX.benefit3Desc}
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow border border-gray-100">
              <Shield className="w-12 h-12 text-yopex-green mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">{t.whyYOPEX.benefit4Title}</h3>
              <p className="text-gray-700">
                {t.whyYOPEX.benefit4Desc}
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow border border-gray-100">
              <Sparkles className="w-12 h-12 text-yopex-green mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">{t.whyYOPEX.benefit5Title}</h3>
              <p className="text-gray-700">
                {t.whyYOPEX.benefit5Desc}
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow border border-gray-100">
              <Target className="w-12 h-12 text-yopex-green mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">{t.whyYOPEX.benefit6Title}</h3>
              <p className="text-gray-700">
                {t.whyYOPEX.benefit6Desc}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-gradient-to-br from-slate-50 to-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">{t.whyYOPEX.section3Title}</h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                {t.whyYOPEX.section3Text1}
              </p>
              <p className="text-gray-700 leading-relaxed mb-6">
                {t.whyYOPEX.section3Text2}
              </p>
              <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-yopex-green">
                <p className="text-gray-800 font-semibold text-lg">
                  {t.whyYOPEX.section3Highlight}
                </p>
              </div>
            </div>
            <div className="rounded-xl overflow-hidden shadow-lg">
              <img
                src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Professioneel team"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-gradient-to-r from-yopex-blue to-yopex-blue-light">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-3xl font-bold mb-6">{t.whyYOPEX.section4Title}</h2>
          <p className="text-2xl font-bold leading-relaxed mb-8">
            {t.whyYOPEX.section4Text}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-lg mt-12">
            <div>
              <div className="text-3xl font-bold text-yopex-gold mb-2">{t.whyYOPEX.value1}</div>
              <p className="text-gray-300">{t.whyYOPEX.value1Desc}</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-yopex-gold mb-2">{t.whyYOPEX.value2}</div>
              <p className="text-gray-300">{t.whyYOPEX.value2Desc}</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-yopex-gold mb-2">{t.whyYOPEX.value3}</div>
              <p className="text-gray-300">{t.whyYOPEX.value3Desc}</p>
            </div>
          </div>
          <p className="text-xl mt-12 leading-relaxed text-gray-200">
            {t.whyYOPEX.closingText}
          </p>
        </div>
      </section>

      <section className="bg-white py-16 px-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <a href="/contact" className="inline-block bg-gradient-to-r from-yopex-blue to-yopex-blue-light hover:from-yopex-blue hover:to-yopex-blue-light text-white font-bold py-6 px-12 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg text-xl min-w-[250px] text-center">
              {t.services.contact}
            </a>
            <a href="/offerte-aanvragen" className="inline-block bg-gradient-to-r from-yopex-green to-yopex-green-dark hover:from-yopex-green-light hover:to-yopex-green-dark text-white font-bold py-6 px-12 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg text-xl min-w-[250px] text-center">
              {t.services.requestQuote}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
