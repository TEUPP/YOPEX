import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Ship, Package, CheckCircle2, Globe, TrendingUp, FileText, Shield, BarChart3, Zap, Clock, Eye, Target } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export default function Zeevracht() {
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
          <h1 className="text-white text-4xl font-bold">{t.services.zeevracht.title}</h1>
          <p className="text-white text-lg mt-4 max-w-3xl">
            {t.services.zeevracht.subtitle}
          </p>
        </div>
      </section>

      <section className="py-16 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              {t.services.zeevracht.intro1}
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              {t.services.zeevracht.intro2}
            </p>
            <div className="bg-gradient-to-r from-yopex-green to-yopex-green-dark text-white p-6 rounded-xl">
              <div className="flex items-center gap-4">
                <Ship className="w-12 h-12 flex-shrink-0" />
                <p className="text-lg font-semibold">
                  {t.services.zeevracht.highlight}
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
                src="https://images.pexels.com/photos/906494/pexels-photo-906494.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Zeevracht containerschip"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">{t.services.zeevracht.section1Title}</h2>
              <p className="text-gray-700 mb-6 leading-relaxed">
                {t.services.zeevracht.section1Intro}
              </p>
              <div className="space-y-4">
                <div className="flex gap-4 items-start bg-white p-4 rounded-xl shadow-sm">
                  <Ship className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-800 mb-1">{t.services.zeevracht.feature1Title}</h3>
                    <p className="text-gray-700 text-sm">{t.services.zeevracht.feature1Desc}</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start bg-white p-4 rounded-xl shadow-sm">
                  <FileText className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-800 mb-1">{t.services.zeevracht.feature2Title}</h3>
                    <p className="text-gray-700 text-sm">{t.services.zeevracht.feature2Desc}</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start bg-white p-4 rounded-xl shadow-sm">
                  <Shield className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-800 mb-1">{t.services.zeevracht.feature3Title}</h3>
                    <p className="text-gray-700 text-sm">{t.services.zeevracht.feature3Desc}</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start bg-white p-4 rounded-xl shadow-sm">
                  <Globe className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-800 mb-1">{t.services.zeevracht.feature4Title}</h3>
                    <p className="text-gray-700 text-sm">{t.services.zeevracht.feature4Desc}</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start bg-white p-4 rounded-xl shadow-sm">
                  <Zap className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-800 mb-1">{t.services.zeevracht.feature5Title}</h3>
                    <p className="text-gray-700 text-sm">{t.services.zeevracht.feature5Desc}</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start bg-white p-4 rounded-xl shadow-sm">
                  <Package className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-800 mb-1">{t.services.zeevracht.feature6Title}</h3>
                    <p className="text-gray-700 text-sm">{t.services.zeevracht.feature6Desc}</p>
                  </div>
                </div>
              </div>
              <div className="mt-6 bg-gradient-to-r from-yopex-blue to-yopex-blue-light text-white p-6 rounded-xl">
                <p className="font-semibold">
                  {t.services.zeevracht.section1Outro}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">{t.services.zeevracht.section2Title}</h2>
          <p className="text-center text-gray-700 mb-8 max-w-3xl mx-auto">
            {t.services.zeevracht.section2Intro}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-12">
            <div className="bg-gray-50 p-6 rounded-xl border-l-4 border-yopex-green">
              <Zap className="w-10 h-10 text-yopex-green mb-4" />
              <h3 className="font-bold text-gray-900 mb-2">{t.services.zeevracht.audience1Title}</h3>
              <p className="text-gray-700 text-sm">{t.services.zeevracht.audience1Desc}</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl border-l-4 border-yopex-green">
              <Globe className="w-10 h-10 text-yopex-green mb-4" />
              <h3 className="font-bold text-gray-900 mb-2">{t.services.zeevracht.audience2Title}</h3>
              <p className="text-gray-700 text-sm">{t.services.zeevracht.audience2Desc}</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl border-l-4 border-yopex-green">
              <Package className="w-10 h-10 text-yopex-green mb-4" />
              <h3 className="font-bold text-gray-900 mb-2">{t.services.zeevracht.audience3Title}</h3>
              <p className="text-gray-700 text-sm">{t.services.zeevracht.audience3Desc}</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl border-l-4 border-yopex-green">
              <TrendingUp className="w-10 h-10 text-yopex-green mb-4" />
              <h3 className="font-bold text-gray-900 mb-2">{t.services.zeevracht.audience4Title}</h3>
              <p className="text-gray-700 text-sm">{t.services.zeevracht.audience4Desc}</p>
            </div>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-md border-2 border-gray-200 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">{t.services.zeevracht.adviceTitle}</h3>
            <p className="text-center text-gray-700 mb-6">{t.services.zeevracht.adviceIntro}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex gap-3 items-center">
                <Target className="w-5 h-5 text-yopex-green flex-shrink-0" />
                <span className="text-gray-800 font-semibold">{t.services.zeevracht.advice1}</span>
              </div>
              <div className="flex gap-3 items-center">
                <BarChart3 className="w-5 h-5 text-yopex-green flex-shrink-0" />
                <span className="text-gray-800 font-semibold">{t.services.zeevracht.advice2}</span>
              </div>
              <div className="flex gap-3 items-center">
                <Shield className="w-5 h-5 text-yopex-green flex-shrink-0" />
                <span className="text-gray-800 font-semibold">{t.services.zeevracht.advice3}</span>
              </div>
              <div className="flex gap-3 items-center">
                <Zap className="w-5 h-5 text-yopex-green flex-shrink-0" />
                <span className="text-gray-800 font-semibold">{t.services.zeevracht.advice4}</span>
              </div>
              <div className="flex gap-3 items-center md:col-span-2">
                <TrendingUp className="w-5 h-5 text-yopex-green flex-shrink-0" />
                <span className="text-gray-800 font-semibold">{t.services.zeevracht.advice5}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">{t.services.zeevracht.section3Title}</h2>
              <p className="text-gray-700 mb-6 leading-relaxed">
                {t.services.zeevracht.section3Intro}
              </p>
              <div className="bg-white p-6 rounded-xl shadow-md mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">{t.services.zeevracht.chainTitle}</h3>
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-yopex-green to-yopex-green-dark text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
                    <span className="text-gray-800 font-semibold">{t.services.zeevracht.chain1}</span>
                  </div>
                  <div className="ml-4 border-l-2 border-yopex-green h-6"></div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-yopex-green to-yopex-green-dark text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
                    <span className="text-gray-800 font-semibold">{t.services.zeevracht.chain2}</span>
                  </div>
                  <div className="ml-4 border-l-2 border-yopex-green h-6"></div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-yopex-green to-yopex-green-dark text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
                    <span className="text-gray-800 font-semibold">{t.services.zeevracht.chain3}</span>
                  </div>
                  <div className="ml-4 border-l-2 border-yopex-green h-6"></div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-yopex-green to-yopex-green-dark text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">4</div>
                    <span className="text-gray-800 font-semibold">{t.services.zeevracht.chain4}</span>
                  </div>
                  <div className="ml-4 border-l-2 border-yopex-green h-6"></div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-yopex-green to-yopex-green-dark text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">5</div>
                    <span className="text-gray-800 font-semibold">{t.services.zeevracht.chain5}</span>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-r from-yopex-green to-yopex-green-dark text-white p-6 rounded-xl">
                <p className="font-semibold text-lg">
                  {t.services.zeevracht.section3Outro}
                </p>
              </div>
            </div>
            <div className="rounded-xl overflow-hidden shadow-md h-96">
              <img
                src="https://images.pexels.com/photos/4246120/pexels-photo-4246120.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Warehouse operaties"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">{t.services.zeevracht.section4Title}</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-8 max-w-3xl mx-auto text-center">
            {t.services.zeevracht.section4Intro}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            <div className="bg-gray-50 p-8 rounded-xl text-center hover:shadow-lg transition-shadow">
              <Eye className="w-12 h-12 text-yopex-green mx-auto mb-4" />
              <h3 className="font-bold text-gray-900 mb-2">{t.services.zeevracht.benefit1Title}</h3>
              <p className="text-gray-700 text-sm">{t.services.zeevracht.benefit1Desc}</p>
            </div>
            <div className="bg-gray-50 p-8 rounded-xl text-center hover:shadow-lg transition-shadow">
              <CheckCircle2 className="w-12 h-12 text-yopex-green mx-auto mb-4" />
              <h3 className="font-bold text-gray-900 mb-2">{t.services.zeevracht.benefit2Title}</h3>
              <p className="text-gray-700 text-sm">{t.services.zeevracht.benefit2Desc}</p>
            </div>
            <div className="bg-gray-50 p-8 rounded-xl text-center hover:shadow-lg transition-shadow">
              <Clock className="w-12 h-12 text-yopex-green mx-auto mb-4" />
              <h3 className="font-bold text-gray-900 mb-2">{t.services.zeevracht.benefit3Title}</h3>
              <p className="text-gray-700 text-sm">{t.services.zeevracht.benefit3Desc}</p>
            </div>
            <div className="bg-gray-50 p-8 rounded-xl text-center hover:shadow-lg transition-shadow">
              <Shield className="w-12 h-12 text-yopex-green mx-auto mb-4" />
              <h3 className="font-bold text-gray-900 mb-2">{t.services.zeevracht.benefit4Title}</h3>
              <p className="text-gray-700 text-sm">{t.services.zeevracht.benefit4Desc}</p>
            </div>
            <div className="bg-gray-50 p-8 rounded-xl text-center hover:shadow-lg transition-shadow md:col-span-2 lg:col-span-2">
              <BarChart3 className="w-12 h-12 text-yopex-green mx-auto mb-4" />
              <h3 className="font-bold text-gray-900 mb-2">{t.services.zeevracht.benefit5Title}</h3>
              <p className="text-gray-700 text-sm">{t.services.zeevracht.benefit5Desc}</p>
            </div>
          </div>
          <div className="bg-gradient-to-r from-yopex-blue to-yopex-blue-light text-white p-8 rounded-xl max-w-3xl mx-auto text-center">
            <p className="text-xl font-bold">
              {t.services.zeevracht.section4Outro}
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">{t.services.zeevracht.section5Title}</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-8 text-center max-w-2xl mx-auto">
            {t.services.zeevracht.section5Intro}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div className="text-center">
              <div className="bg-gradient-to-r from-yopex-green to-yopex-green-dark w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 text-xl mb-2">{t.services.zeevracht.value1Title}</h3>
              <p className="text-gray-700">{t.services.zeevracht.value1Desc}</p>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-r from-yopex-green to-yopex-green-dark w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 text-xl mb-2">{t.services.zeevracht.value2Title}</h3>
              <p className="text-gray-700">{t.services.zeevracht.value2Desc}</p>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-r from-yopex-green to-yopex-green-dark w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Ship className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 text-xl mb-2">{t.services.zeevracht.value3Title}</h3>
              <p className="text-gray-700">{t.services.zeevracht.value3Desc}</p>
            </div>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-lg border-2 border-yopex-green text-center">
            <Ship className="w-16 h-16 text-yopex-green mx-auto mb-4" />
            <p className="text-2xl font-bold text-gray-900">
              {t.services.zeevracht.section5Outro}
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-gradient-to-r from-yopex-blue to-yopex-blue-light">
        <div className="max-w-4xl mx-auto text-center">
          <Ship className="w-16 h-16 text-yopex-green mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-white mb-6">{t.services.zeevracht.ctaTitle}</h2>
          <p className="text-lg text-white leading-relaxed mb-8">
            {t.services.zeevracht.ctaDescription}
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
