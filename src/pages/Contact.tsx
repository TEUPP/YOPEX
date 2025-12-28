import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Phone, Mail, MapPin, Clock } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

interface ContactInfo {
  address: {
    street: string;
    city: string;
  };
  phone: string;
  email: string;
}

interface DayHours {
  open: string;
  close: string;
  closed: boolean;
}

interface OpeningHours {
  monday: DayHours;
  tuesday: DayHours;
  wednesday: DayHours;
  thursday: DayHours;
  friday: DayHours;
  saturday: DayHours;
  sunday: DayHours;
}

export default function Contact() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [contactInfo, setContactInfo] = useState<ContactInfo>({
    address: {
      street: 'Kievit 27',
      city: '4021 JD Maurik'
    },
    phone: '+31 (0)345 123 456',
    email: 'info@evopl.nl'
  });
  const [openingHours, setOpeningHours] = useState<OpeningHours>({
    monday: { open: '09:00', close: '17:00', closed: false },
    tuesday: { open: '09:00', close: '17:00', closed: false },
    wednesday: { open: '09:00', close: '17:00', closed: false },
    thursday: { open: '09:00', close: '17:00', closed: false },
    friday: { open: '09:00', close: '17:00', closed: false },
    saturday: { open: '09:00', close: '17:00', closed: true },
    sunday: { open: '09:00', close: '17:00', closed: true },
  });

  useEffect(() => {
    loadContactInfo();

    const channel = supabase
      .channel('contact_settings_changes')
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'site_settings',
          filter: 'setting_key=eq.contact_info',
        },
        (payload) => {
          if (payload.new && 'setting_value' in payload.new) {
            setContactInfo(payload.new.setting_value as ContactInfo);
          }
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'site_settings',
          filter: 'setting_key=eq.opening_hours',
        },
        (payload) => {
          if (payload.new && 'setting_value' in payload.new) {
            setOpeningHours(payload.new.setting_value as OpeningHours);
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  async function loadContactInfo() {
    try {
      const { data, error } = await supabase
        .from('site_settings')
        .select('setting_key, setting_value')
        .in('setting_key', ['contact_info', 'opening_hours']);

      if (error) throw error;

      if (data) {
        data.forEach((setting) => {
          if (setting.setting_key === 'contact_info') {
            setContactInfo(setting.setting_value as ContactInfo);
          } else if (setting.setting_key === 'opening_hours') {
            setOpeningHours(setting.setting_value as OpeningHours);
          }
        });
      }
    } catch (error) {
      console.error('Error loading contact info:', error);
    }
  }

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-r from-yopex-blue to-yopex-green py-8 px-8">
        <div className="max-w-7xl mx-auto">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-white hover:text-yopex-gold transition-colors mb-6"
          >
            <ArrowLeft className="w-5 h-5" />
            {t.contact.title}
          </button>
          <h1 className="text-white text-4xl font-bold">{t.contact.title}</h1>
        </div>
      </section>

      <section className="py-16 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-8">Evo PL B.V.</h2>

                  <div className="space-y-6">
                    <div className="flex gap-4 items-start">
                      <MapPin className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="font-bold text-gray-800 mb-2">{t.contact.info.address}</h3>
                        <p className="text-gray-700">{contactInfo.address.street}</p>
                        <p className="text-gray-700">{contactInfo.address.city}</p>
                        <p className="text-gray-700">Nederland</p>
                      </div>
                    </div>

                    <div className="flex gap-4 items-start">
                      <Phone className="w-6 h-6 text-yopex-gold flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="font-bold text-gray-800 mb-2">{t.contact.info.phone}</h3>
                        <p className="text-gray-700">{contactInfo.phone}</p>
                        <p className="text-sm text-gray-600 mt-1">Bereikbaar op werkdagen</p>
                      </div>
                    </div>

                    <div className="flex gap-4 items-start">
                      <Mail className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="font-bold text-gray-800 mb-2">{t.contact.info.email}</h3>
                        <p className="text-gray-700">{contactInfo.email}</p>
                        <p className="text-sm text-gray-600 mt-1">We reageren binnen 24 uur</p>
                      </div>
                    </div>

                    <div className="flex gap-4 items-start">
                      <Clock className="w-6 h-6 text-yopex-gold flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="font-bold text-gray-800 mb-3">Openingstijden</h3>
                        <div className="space-y-1">
                          {Object.entries(openingHours).map(([day, hours]) => {
                            const dayNames: Record<string, string> = {
                              monday: 'Maandag',
                              tuesday: 'Dinsdag',
                              wednesday: 'Woensdag',
                              thursday: 'Donderdag',
                              friday: 'Vrijdag',
                              saturday: 'Zaterdag',
                              sunday: 'Zondag',
                            };

                            return (
                              <p key={day} className="text-gray-700">
                                <span className="font-medium">{dayNames[day]}:</span>{' '}
                                {hours.closed ? 'Gesloten' : `${hours.open} - ${hours.close}`}
                              </p>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-yopex-blue to-yopex-blue-light text-white rounded-xl p-8 border border-gray-100 shadow-md">
                  <h3 className="font-bold text-xl mb-4 text-yopex-gold">{t.contact.subtitle}</h3>
                  <form className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold mb-2">{t.contact.form.name}</label>
                      <input
                        type="text"
                        placeholder={t.contact.form.name}
                        className="w-full px-4 py-2 rounded text-gray-800"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">{t.contact.form.email}</label>
                      <input
                        type="email"
                        placeholder={t.contact.form.email}
                        className="w-full px-4 py-2 rounded text-gray-800"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">{t.contact.form.message}</label>
                      <textarea
                        placeholder={t.contact.form.message}
                        rows={4}
                        className="w-full px-4 py-2 rounded text-gray-800"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-yopex-green to-yopex-green-dark hover:from-yopex-gold hover:to-yopex-gold-dark text-white font-bold py-2 rounded-xl transition-all shadow-md hover:shadow-lg"
                    >
                      {t.contact.form.submit}
                    </button>
                  </form>
                </div>
              </div>
            </div>

            <div>
              <div className="rounded-lg overflow-hidden shadow-lg h-full min-h-[600px]">
                <iframe
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2460.8462847829486!2d5.602915!3d51.916667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c704f3a8f8f8f8%3A0x1234567890abcdef!2sKievit%2027%2C%204021%20JD%20Maurik!5e0!3m2!1snl!2snl!4v1234567890"
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Evo PL B.V. locatie"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f5f5f5] py-16 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-xl p-12 shadow-md border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Routekaart aanvragen</h2>
            <p className="text-gray-700 mb-6">
              Klik de knop hieronder om de route van uw huidige locatie naar ons kantoor op Google Maps te zien.
            </p>
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=Kievit+27,4021+JD+Maurik,Netherlands"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-gradient-to-r from-yopex-blue to-yopex-blue-light hover:from-yopex-green hover:to-yopex-green-dark text-white font-bold py-3 px-8 rounded-xl transition-all shadow-md hover:shadow-lg"
            >
              Route op Google Maps
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
