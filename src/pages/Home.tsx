import { useNavigate, Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { useState, useEffect } from 'react';
import { Package, Plane, Ship, Users, Warehouse, TrendingUp, Mail, CheckCircle2 } from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!consent) {
      setError(t.consent.required);
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/interested-signup`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          },
          body: JSON.stringify({
            email,
            firstName,
            consent: true,
            consentText: t.consent.checkbox
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Er is iets misgegaan');
      }

      setSuccess(true);
      setEmail('');
      setFirstName('');
      setConsent(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Er is iets misgegaan');
    } finally {
      setLoading(false);
    }
  };

  const services = [
    { name: t.home.services.warehousing, slug: 'warehousing', icon: Warehouse },
    { name: t.home.services.fulfilment, slug: 'fulfilment', icon: Package },
    { name: t.home.services.supplyChain, slug: 'supply-chain', icon: TrendingUp },
    { name: t.home.services.luchtvracht, slug: 'luchtvracht', icon: Plane },
    { name: t.home.services.zeevracht, slug: 'zeevracht', icon: Ship },
    { name: t.home.services.customerService, slug: 'customer-service', icon: Users }
  ];

  const handleServiceClick = (slug: string) => {
    navigate(`/service/${slug}`);
  };

  return (
    <div className="min-h-screen bg-white">
      <section className="relative h-[55vh] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/70 via-slate-900/50 to-transparent z-10"></div>
        <img
          src="/drinkingwater-05-blog-partnership.jpg"
          alt="YOPEX partnership - samen werken aan jouw succes"
          className="w-full h-full object-cover animate-[zoom_20s_ease-in-out_infinite_alternate]"
        />
        <div className="absolute inset-0 z-20 flex items-center justify-center px-8">
          <div className={`max-w-4xl text-center transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-2xl">
              {t.home.hero.title}
            </h1>
            <p className="text-xl md:text-2xl text-white mb-8 drop-shadow-lg">
              {t.home.hero.description}
            </p>
          </div>
        </div>
      </section>

      <section className="relative bg-gradient-to-r from-yopex-blue to-yopex-green py-12 px-8 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-yopex-gold rounded-full blur-3xl animate-[float_6s_ease-in-out_infinite]"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-yopex-gold rounded-full blur-3xl animate-[float_8s_ease-in-out_infinite_reverse]"></div>
        </div>
        <div className={`max-w-5xl mx-auto relative z-10 transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`}>
          <p className="text-white text-2xl md:text-4xl font-bold text-center leading-relaxed">
            {t.home.motto}
          </p>
        </div>
      </section>

      <section className="bg-white py-16 px-8">
        <div className={`max-w-4xl mx-auto text-center transform transition-all duration-1000 delay-500 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-8">
            <p className="text-lg text-gray-700 font-semibold">
              {t.home.hero.moreInfo}
            </p>
            <button
              onClick={() => navigate('/over-ons')}
              className="bg-gradient-to-r from-yopex-green to-yopex-green-dark hover:from-yopex-green-light hover:to-yopex-green text-white font-bold py-3 px-8 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-md hover:shadow-lg whitespace-nowrap"
              aria-label="Lees meer over YOPEX"
            >
              {t.home.hero.aboutUs}
            </button>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100 py-20 px-8" aria-labelledby="diensten-heading">
        <div className="max-w-7xl mx-auto">
          <h2 id="diensten-heading" className={`text-gray-900 text-4xl md:text-5xl font-bold mb-16 text-center transform transition-all duration-1000 delay-700 ${isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}>
            {t.home.services.title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <button
                  key={service.slug}
                  onClick={() => handleServiceClick(service.slug)}
                  className={`group bg-white hover:bg-gradient-to-br hover:from-yopex-green hover:to-yopex-green-dark text-gray-900 hover:text-white font-semibold py-8 px-8 rounded-2xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 shadow-lg hover:shadow-2xl text-lg border border-gray-100 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
                  style={{ transitionDelay: `${900 + index * 100}ms` }}
                >
                  <div className="flex flex-col items-center gap-4">
                    <Icon className="w-12 h-12 text-yopex-green group-hover:text-yopex-gold transition-all duration-300 group-hover:scale-110" />
                    <span>{service.name}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-yopex-blue-light via-yopex-blue to-yopex-blue-light py-20 px-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10 w-72 h-72 bg-yopex-green rounded-full blur-3xl animate-[float_10s_ease-in-out_infinite]"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-yopex-gold rounded-full blur-3xl animate-[float_12s_ease-in-out_infinite_reverse]"></div>
        </div>
        <div className={`max-w-3xl mx-auto relative z-10 transform transition-all duration-1000 delay-[1500ms] ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="text-center mb-10">
            <Mail className="w-16 h-16 text-yopex-gold mx-auto mb-6" />
            <h2 className="text-white text-3xl md:text-4xl font-bold mb-4">
              {t.home.newsletter.title}
            </h2>
            <p className="text-gray-300 text-lg md:text-xl leading-relaxed">
              {t.home.newsletter.description}
            </p>
          </div>

          {success ? (
            <div className="bg-gradient-to-r from-yopex-green to-yopex-green-dark text-white p-8 rounded-2xl shadow-2xl text-center">
              <CheckCircle2 className="w-16 h-16 mx-auto mb-4 text-yopex-gold" />
              <h3 className="text-2xl font-bold mb-2">{t.home.newsletter.successTitle}</h3>
              <p className="text-lg">{t.home.newsletter.successMessage}</p>
            </div>
          ) : (
            <form onSubmit={handleSignup} className="bg-white p-8 md:p-10 rounded-2xl shadow-2xl">
              <div className="space-y-6">
                <div>
                  <label htmlFor="firstName" className="block text-gray-700 font-semibold mb-2 text-lg">
                    {t.home.newsletter.firstNameLabel}
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    required
                    className="w-full px-4 py-4 border-2 border-gray-300 rounded-xl focus:border-yopex-green focus:ring-2 focus:ring-yopex-green/20 transition-all duration-200 text-lg"
                    placeholder={t.home.newsletter.firstNamePlaceholder}
                    disabled={loading}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-gray-700 font-semibold mb-2 text-lg">
                    {t.home.newsletter.emailLabel}
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full px-4 py-4 border-2 border-gray-300 rounded-xl focus:border-yopex-green focus:ring-2 focus:ring-yopex-green/20 transition-all duration-200 text-lg"
                    placeholder={t.home.newsletter.emailPlaceholder}
                    disabled={loading}
                  />
                </div>
                <div className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    id="consent"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-1 w-5 h-5 text-yopex-green border-2 border-gray-300 rounded focus:ring-2 focus:ring-yopex-green/20 cursor-pointer"
                    disabled={loading}
                  />
                  <label htmlFor="consent" className="text-gray-700 text-base leading-relaxed cursor-pointer select-none">
                    {t.consent.checkbox}
                  </label>
                </div>
                {error && (
                  <div className="bg-red-50 border-2 border-red-200 text-red-700 px-4 py-3 rounded-xl">
                    {error}
                  </div>
                )}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-yopex-green to-yopex-green-dark hover:from-yopex-gold hover:to-yopex-gold-dark text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-2xl text-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {loading ? t.home.newsletter.submitting : t.home.newsletter.submitButton}
                </button>
                <p className="text-gray-500 text-sm text-center">
                  {t.consent.privacyLink}{' '}
                  <Link to="/privacybeleid" className="text-yopex-green hover:text-yopex-green-dark underline">
                    {t.footer.privacyPolicy.toLowerCase()}
                  </Link>
                </p>
              </div>
            </form>
          )}
        </div>
      </section>

      <section className="bg-gradient-to-b from-white to-slate-50 py-20 px-8">
        <div className={`max-w-4xl mx-auto transform transition-all duration-1000 delay-[1700ms] ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <Link to="/contact" className="inline-block bg-gradient-to-r from-yopex-blue to-yopex-blue-light hover:from-yopex-blue-light hover:to-yopex-blue text-white font-bold py-6 px-12 rounded-xl transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 shadow-lg hover:shadow-2xl text-xl min-w-[250px] text-center group relative overflow-hidden">
              <span className="relative z-10">{t.home.cta.contact}</span>
              <div className="absolute inset-0 bg-gradient-to-r from-yopex-gold to-yopex-gold-dark transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </Link>
            <Link to="/offerte-aanvragen" className="inline-block bg-gradient-to-r from-yopex-green to-yopex-green-dark hover:from-yopex-gold hover:to-yopex-gold-dark text-white font-bold py-6 px-12 rounded-xl transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 shadow-lg hover:shadow-2xl text-xl min-w-[250px] text-center group relative overflow-hidden">
              <span className="relative z-10">{t.home.cta.requestQuote}</span>
              <div className="absolute inset-0 bg-gradient-to-r from-yopex-gold-dark to-yopex-green transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
