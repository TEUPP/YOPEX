import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Plane, Clock, Shield, CheckCircle2, Zap, Package, TrendingUp, BarChart3, FileText, Globe, Target } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export default function Luchtvracht() {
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
          <h1 className="text-white text-4xl font-bold">{t.services.luchtvracht.title}</h1>
          <p className="text-white text-lg mt-4 max-w-3xl">
            {t.services.luchtvracht.subtitle}
          </p>
        </div>
      </section>

      <section className="py-16 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              {t.services.luchtvracht.intro1}
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              {t.services.luchtvracht.intro2}
            </p>
            <div className="bg-gradient-to-r from-yopex-green to-yopex-green-dark text-white p-6 rounded-xl">
              <div className="flex items-center gap-4">
                <Plane className="w-12 h-12 flex-shrink-0" />
                <p className="text-lg font-semibold">
                  {t.services.luchtvracht.highlight}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="rounded-xl overflow-hidden shadow-md h-80">
              <img
                src="https://images.pexels.com/photos/262353/pexels-photo-262353.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Luchtvracht cargo"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">{t.services.luchtvracht.section1Title}</h2>
              <p className="text-gray-700 mb-6 leading-relaxed">
                {t.services.luchtvracht.section1Intro}
              </p>
              <div className="space-y-4">
                <div className="flex gap-4 items-start bg-white p-4 rounded-xl shadow-sm">
                  <Plane className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-800 mb-1">{t.services.luchtvracht.feature1Title}</h3>
                    <p className="text-gray-700 text-sm">{t.services.luchtvracht.feature1Desc}</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start bg-white p-4 rounded-xl shadow-sm">
                  <FileText className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-800 mb-1">{t.services.luchtvracht.feature2Title}</h3>
                    <p className="text-gray-700 text-sm">{t.services.luchtvracht.feature2Desc}</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start bg-white p-4 rounded-xl shadow-sm">
                  <Shield className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-800 mb-1">{t.services.luchtvracht.feature3Title}</h3>
                    <p className="text-gray-700 text-sm">{t.services.luchtvracht.feature3Desc}</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start bg-white p-4 rounded-xl shadow-sm">
                  <BarChart3 className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-800 mb-1">{t.services.luchtvracht.feature4Title}</h3>
                    <p className="text-gray-700 text-sm">{t.services.luchtvracht.feature4Desc}</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start bg-white p-4 rounded-xl shadow-sm">
                  <CheckCircle2 className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-800 mb-1">{t.services.luchtvracht.feature5Title}</h3>
                    <p className="text-gray-700 text-sm">{t.services.luchtvracht.feature5Desc}</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start bg-white p-4 rounded-xl shadow-sm">
                  <Package className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-800 mb-1">{t.services.luchtvracht.feature6Title}</h3>
                    <p className="text-gray-700 text-sm">{t.services.luchtvracht.feature6Desc}</p>
                  </div>
                </div>
              </div>
              <div className="mt-6 bg-gradient-to-r from-yopex-blue to-yopex-blue-light text-white p-6 rounded-xl">
                <p className="font-semibold">
                  {t.services.luchtvracht.section1Outro}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">{t.services.luchtvracht.section2Title}</h2>
          <p className="text-center text-gray-700 mb-8 max-w-3xl mx-auto">
            {t.services.luchtvracht.section2Intro}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto mb-8">
            <div className="bg-gray-50 p-6 rounded-xl border-l-4 border-yopex-green">
              <Zap className="w-10 h-10 text-yopex-green mb-4" />
              <h3 className="font-bold text-gray-900 mb-2">{t.services.luchtvracht.audience1Title}</h3>
              <p className="text-gray-700 text-sm">{t.services.luchtvracht.audience1Desc}</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl border-l-4 border-yopex-green">
              <TrendingUp className="w-10 h-10 text-yopex-green mb-4" />
              <h3 className="font-bold text-gray-900 mb-2">{t.services.luchtvracht.audience2Title}</h3>
              <p className="text-gray-700 text-sm">{t.services.luchtvracht.audience2Desc}</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl border-l-4 border-yopex-green">
              <BarChart3 className="w-10 h-10 text-yopex-green mb-4" />
              <h3 className="font-bold text-gray-900 mb-2">{t.services.luchtvracht.audience3Title}</h3>
              <p className="text-gray-700 text-sm">{t.services.luchtvracht.audience3Desc}</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl border-l-4 border-yopex-green">
              <Shield className="w-10 h-10 text-yopex-green mb-4" />
              <h3 className="font-bold text-gray-900 mb-2">{t.services.luchtvracht.audience4Title}</h3>
              <p className="text-gray-700 text-sm">{t.services.luchtvracht.audience4Desc}</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl border-l-4 border-yopex-green md:col-span-2 lg:col-span-2">
              <Clock className="w-10 h-10 text-yopex-green mb-4" />
              <h3 className="font-bold text-gray-900 mb-2">{t.services.luchtvracht.audience5Title}</h3>
              <p className="text-gray-700 text-sm">{t.services.luchtvracht.audience5Desc}</p>
            </div>
          </div>
          <div className="bg-gradient-to-r from-yopex-green to-yopex-green-dark text-white p-8 rounded-xl max-w-3xl mx-auto text-center">
            <p className="text-xl font-bold">
              {t.services.luchtvracht.section2Outro}
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">{t.services.luchtvracht.section3Title}</h2>
              <p className="text-gray-700 mb-6 leading-relaxed">
                {t.services.luchtvracht.section3Intro}
              </p>
              <div className="bg-white p-6 rounded-xl shadow-md mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">{t.services.luchtvracht.chainTitle}</h3>
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-yopex-green to-yopex-green-dark text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
                    <span className="text-gray-800 font-semibold">{t.services.luchtvracht.chain1}</span>
                  </div>
                  <div className="ml-4 border-l-2 border-yopex-green h-6"></div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-yopex-green to-yopex-green-dark text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
                    <span className="text-gray-800 font-semibold">{t.services.luchtvracht.chain2}</span>
                  </div>
                  <div className="ml-4 border-l-2 border-yopex-green h-6"></div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-yopex-green to-yopex-green-dark text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
                    <span className="text-gray-800 font-semibold">{t.services.luchtvracht.chain3}</span>
                  </div>
                  <div className="ml-4 border-l-2 border-yopex-green h-6"></div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-yopex-green to-yopex-green-dark text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">4</div>
                    <span className="text-gray-800 font-semibold">{t.services.luchtvracht.chain4}</span>
                  </div>
                  <div className="ml-4 border-l-2 border-yopex-green h-6"></div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-yopex-green to-yopex-green-dark text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">5</div>
                    <span className="text-gray-800 font-semibold">{t.services.luchtvracht.chain5}</span>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-r from-yopex-blue to-yopex-blue-light text-white p-6 rounded-xl">
                <p className="font-semibold">
                  {t.services.luchtvracht.section3Outro}
                </p>
              </div>
            </div>
            <div className="rounded-xl overflow-hidden shadow-md h-96">
              <img
                src="https://images.pexels.com/photos/4482051/pexels-photo-4482051.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Warehouse en fulfilment"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">{t.services.luchtvracht.section4Title}</h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-gray-700 leading-relaxed mb-8 text-center">
              {t.services.luchtvracht.section4Intro}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="flex gap-4 items-start bg-gray-50 p-6 rounded-xl">
                <Target className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-gray-800 mb-2">{t.services.luchtvracht.advice1Title}</h3>
                  <p className="text-gray-700 text-sm">{t.services.luchtvracht.advice1Desc}</p>
                </div>
              </div>
              <div className="flex gap-4 items-start bg-gray-50 p-6 rounded-xl">
                <Globe className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-gray-800 mb-2">{t.services.luchtvracht.advice2Title}</h3>
                  <p className="text-gray-700 text-sm">{t.services.luchtvracht.advice2Desc}</p>
                </div>
              </div>
              <div className="flex gap-4 items-start bg-gray-50 p-6 rounded-xl">
                <Package className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-gray-800 mb-2">{t.services.luchtvracht.advice3Title}</h3>
                  <p className="text-gray-700 text-sm">{t.services.luchtvracht.advice3Desc}</p>
                </div>
              </div>
              <div className="flex gap-4 items-start bg-gray-50 p-6 rounded-xl">
                <BarChart3 className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-gray-800 mb-2">{t.services.luchtvracht.advice4Title}</h3>
                  <p className="text-gray-700 text-sm">{t.services.luchtvracht.advice4Desc}</p>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-r from-yopex-green to-yopex-green-dark text-white p-8 rounded-xl text-center">
              <p className="text-xl font-bold">
                {t.services.luchtvracht.section4Outro}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">{t.services.luchtvracht.section5Title}</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-8">
            {t.services.luchtvracht.section5Intro}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto mb-8">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <Zap className="w-12 h-12 text-yopex-green mx-auto mb-4" />
              <h3 className="font-bold text-gray-900 mb-2">{t.services.luchtvracht.value1Title}</h3>
              <p className="text-gray-700 text-sm">{t.services.luchtvracht.value1Desc}</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <TrendingUp className="w-12 h-12 text-yopex-green mx-auto mb-4" />
              <h3 className="font-bold text-gray-900 mb-2">{t.services.luchtvracht.value2Title}</h3>
              <p className="text-gray-700 text-sm">{t.services.luchtvracht.value2Desc}</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <CheckCircle2 className="w-12 h-12 text-yopex-green mx-auto mb-4" />
              <h3 className="font-bold text-gray-900 mb-2">{t.services.luchtvracht.value3Title}</h3>
              <p className="text-gray-700 text-sm">{t.services.luchtvracht.value3Desc}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-gradient-to-r from-yopex-blue to-yopex-blue-light">
        <div className="max-w-4xl mx-auto text-center">
          <Plane className="w-16 h-16 text-yopex-green mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-white mb-6">{t.services.luchtvracht.ctaTitle}</h2>
          <p className="text-lg text-white leading-relaxed mb-8">
            {t.services.luchtvracht.ctaDescription}
          </p>
        </div>
      </section>

      <section className="bg-white py-16 px-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <button
              onClick={() => navigate('/contact')}
              className="inline-block bg-gradient-to-r from-yopex-blue to-yopex-blue-light hover:from-yopex-blue hover:to-yopex-blue-light text-white font-bold py-6 px-12 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg text-xl min-w-[250px] text-center"
            >
              {t.services.contact}
            </button>
            <button
              onClick={() => navigate('/offerte-aanvragen')}
              className="inline-block bg-gradient-to-r from-yopex-green to-yopex-green-dark hover:from-yopex-green-light hover:to-yopex-green-dark text-white font-bold py-6 px-12 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg text-xl min-w-[250px] text-center"
            >
              {t.services.requestQuote}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
