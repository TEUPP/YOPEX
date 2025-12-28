import { useEffect, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { supabase, Vacancy } from '../lib/supabase';
import { Briefcase, MapPin, Clock, Mail } from 'lucide-react';

export default function Vacatures() {
  const { language, t } = useLanguage();
  const [vacancies, setVacancies] = useState<Vacancy[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadVacancies();
  }, []);

  async function loadVacancies() {
    try {
      const { data, error } = await supabase
        .from('vacancies')
        .select('*')
        .eq('published', true)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setVacancies(data || []);
    } catch (error) {
      console.error('Error loading vacancies:', error);
    } finally {
      setLoading(false);
    }
  }

  const formatEmploymentType = (type: string) => {
    const types: Record<string, { nl: string; en: string }> = {
      'full-time': { nl: 'Voltijd', en: 'Full-time' },
      'part-time': { nl: 'Deeltijd', en: 'Part-time' },
      'contract': { nl: 'Contract', en: 'Contract' },
      'freelance': { nl: 'Freelance', en: 'Freelance' },
      'internship': { nl: 'Stage', en: 'Internship' },
    };
    return types[type]?.[language] || type;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <section className="relative py-24 px-8 bg-gradient-to-br from-slate-900 via-slate-800 to-yopex-blue">
        <div className="absolute inset-0 bg-gradient-to-r from-yopex-green/10 to-yopex-gold/10"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            {language === 'nl' ? 'Werken bij YOPEX' : 'Work at YOPEX'}
          </h1>
          <p className="text-xl text-slate-300 leading-relaxed">
            {language === 'nl'
              ? 'Sluit je aan bij ons team van logistieke professionals en groei mee met YOPEX.'
              : 'Join our team of logistics professionals and grow with YOPEX.'}
          </p>
        </div>
      </section>

      <section className="py-16 px-8">
        <div className="max-w-5xl mx-auto">
          {loading ? (
            <div className="space-y-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white rounded-xl p-8 shadow-sm animate-pulse">
                  <div className="h-8 bg-slate-200 rounded w-3/4 mb-4"></div>
                  <div className="h-4 bg-slate-200 rounded w-1/2 mb-6"></div>
                  <div className="h-20 bg-slate-200 rounded mb-4"></div>
                </div>
              ))}
            </div>
          ) : vacancies.length === 0 ? (
            <div className="bg-white rounded-xl p-16 shadow-sm text-center">
              <Briefcase className="w-20 h-20 text-slate-300 mx-auto mb-6" />
              <h2 className="text-2xl font-bold text-slate-900 mb-3">
                {language === 'nl'
                  ? 'Geen vacatures beschikbaar'
                  : 'No vacancies available'}
              </h2>
              <p className="text-slate-600 text-lg">
                {language === 'nl'
                  ? 'Op dit moment hebben we geen openstaande vacatures. Blijf onze website volgen voor toekomstige mogelijkheden.'
                  : 'We currently have no open positions. Keep following our website for future opportunities.'}
              </p>
            </div>
          ) : (
            <div className="space-y-8">
              {vacancies.map((vacancy) => (
                <div
                  key={vacancy.id}
                  className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden"
                >
                  <div className="p-8">
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex-1">
                        <h2 className="text-3xl font-bold text-slate-900 mb-3">
                          {language === 'nl' ? vacancy.title_nl : vacancy.title_en}
                        </h2>
                        <div className="flex flex-wrap gap-4 text-slate-600">
                          <div className="flex items-center gap-2">
                            <MapPin className="w-5 h-5 text-sky-600" />
                            <span className="font-medium">{vacancy.location}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Briefcase className="w-5 h-5 text-sky-600" />
                            <span className="font-medium">
                              {formatEmploymentType(vacancy.employment_type)}
                            </span>
                          </div>
                          {vacancy.salary_range && (
                            <div className="flex items-center gap-2">
                              <span className="font-medium text-green-600">
                                {vacancy.salary_range}
                              </span>
                            </div>
                          )}
                          {vacancy.closes_at && (
                            <div className="flex items-center gap-2">
                              <Clock className="w-5 h-5 text-sky-600" />
                              <span className="font-medium">
                                {language === 'nl' ? 'Deadline: ' : 'Deadline: '}
                                {new Date(vacancy.closes_at).toLocaleDateString(
                                  language === 'nl' ? 'nl-NL' : 'en-GB'
                                )}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-bold text-slate-900 mb-3">
                        {language === 'nl' ? 'Functiebeschrijving' : 'Job Description'}
                      </h3>
                      <p className="text-slate-700 leading-relaxed whitespace-pre-line">
                        {language === 'nl'
                          ? vacancy.description_nl
                          : vacancy.description_en}
                      </p>
                    </div>

                    {((language === 'nl' && vacancy.requirements_nl.length > 0) ||
                      (language === 'en' && vacancy.requirements_en.length > 0)) && (
                      <div className="mb-8">
                        <h3 className="text-xl font-bold text-slate-900 mb-3">
                          {language === 'nl' ? 'Vereisten' : 'Requirements'}
                        </h3>
                        <ul className="space-y-2">
                          {(language === 'nl'
                            ? vacancy.requirements_nl
                            : vacancy.requirements_en
                          ).map((req, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-slate-700">
                              <span className="text-sky-600 mt-1">•</span>
                              <span className="leading-relaxed">{req}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="pt-6 border-t border-slate-200">
                      <a
                        href={`mailto:${vacancy.application_email}?subject=${encodeURIComponent(
                          `Application: ${
                            language === 'nl' ? vacancy.title_nl : vacancy.title_en
                          }`
                        )}`}
                        className="inline-flex items-center gap-3 bg-gradient-to-r from-yopex-green-light to-yopex-green-dark hover:from-sky-700 hover:to-yopex-green-dark text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 shadow-md hover:shadow-xl"
                      >
                        <Mail className="w-5 h-5" />
                        {language === 'nl' ? 'Solliciteer nu' : 'Apply now'}
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-16 px-8 bg-gradient-to-br from-slate-900 via-slate-800 to-yopex-blue">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            {language === 'nl'
              ? 'Geen geschikte vacature gevonden?'
              : 'No suitable vacancy found?'}
          </h2>
          <p className="text-slate-300 text-lg mb-8 leading-relaxed">
            {language === 'nl'
              ? 'Stuur ons een open sollicitatie. We zijn altijd op zoek naar getalenteerde mensen om ons team te versterken.'
              : 'Send us an open application. We are always looking for talented people to strengthen our team.'}
          </p>
          <a
            href="mailto:careers@yopex.eu?subject=Open Application"
            className="inline-flex items-center gap-3 bg-white hover:bg-slate-100 text-slate-900 font-semibold px-8 py-4 rounded-lg transition-all duration-300 shadow-md hover:shadow-xl"
          >
            <Mail className="w-5 h-5" />
            {language === 'nl' ? 'Open sollicitatie' : 'Open application'}
          </a>
        </div>
      </section>
    </div>
  );
}
