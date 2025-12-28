import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import AdminLayout from '../../components/admin/AdminLayout';
import { Save, AlertCircle, CheckCircle, Clock } from 'lucide-react';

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

export default function SiteSettings() {
  const [contactInfo, setContactInfo] = useState<ContactInfo>({
    address: {
      street: '',
      city: '',
    },
    phone: '',
    email: '',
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
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    loadSettings();
  }, []);

  async function loadSettings() {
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
      console.error('Error loading settings:', error);
      setMessage({ type: 'error', text: 'Fout bij het laden van instellingen' });
    } finally {
      setLoading(false);
    }
  }

  async function handleSave() {
    setSaving(true);
    setMessage(null);

    try {
      // Get current user
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        throw new Error('Niet ingelogd');
      }

      // Get admin user id
      const { data: adminUser, error: adminError } = await supabase
        .from('admin_users')
        .select('id')
        .eq('auth_user_id', user.id)
        .maybeSingle();

      if (adminError) {
        console.error('Error fetching admin user:', adminError);
        throw adminError;
      }

      if (!adminUser) {
        throw new Error('Admin gebruiker niet gevonden');
      }

      // Use upsert to handle both insert and update cases
      const updates = [
        supabase
          .from('site_settings')
          .upsert(
            {
              setting_key: 'contact_info',
              setting_value: contactInfo,
              updated_by: adminUser.id,
            },
            {
              onConflict: 'setting_key',
            }
          ),
        supabase
          .from('site_settings')
          .upsert(
            {
              setting_key: 'opening_hours',
              setting_value: openingHours,
              updated_by: adminUser.id,
            },
            {
              onConflict: 'setting_key',
            }
          ),
      ];

      const results = await Promise.all(updates);

      // Check for errors and log details
      const errors = results.filter((r) => r.error);
      if (errors.length > 0) {
        console.error('Database errors:', errors);
        throw errors[0].error;
      }

      // Reload settings to confirm they were saved
      await loadSettings();

      setMessage({ type: 'success', text: 'Instellingen succesvol opgeslagen!' });
    } catch (error: any) {
      console.error('Error saving settings:', error);
      const errorMessage = error?.message || 'Onbekende fout bij het opslaan';
      setMessage({ type: 'error', text: `Fout bij het opslaan: ${errorMessage}` });
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <AdminLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Site Instellingen</h1>
            <p className="text-slate-600 mt-2">Beheer contactgegevens en andere website instellingen</p>
          </div>
          <div className="bg-white rounded-xl p-8 shadow-sm">
            <div className="animate-pulse space-y-4">
              <div className="h-4 bg-slate-200 rounded w-1/4"></div>
              <div className="h-10 bg-slate-200 rounded"></div>
              <div className="h-4 bg-slate-200 rounded w-1/4"></div>
              <div className="h-10 bg-slate-200 rounded"></div>
            </div>
          </div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Site Instellingen</h1>
          <p className="text-slate-600 mt-2">Beheer contactgegevens en andere website instellingen</p>
        </div>

        {message && (
          <div
            className={`p-4 rounded-lg flex items-center gap-3 ${
              message.type === 'success'
                ? 'bg-green-50 text-green-800 border border-green-200'
                : 'bg-red-50 text-red-800 border border-red-200'
            }`}
          >
            {message.type === 'success' ? (
              <CheckCircle className="w-5 h-5" />
            ) : (
              <AlertCircle className="w-5 h-5" />
            )}
            <span className="font-medium">{message.text}</span>
          </div>
        )}

        <div className="bg-white rounded-xl p-8 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-6">Contactgegevens</h2>
          <p className="text-slate-600 text-sm mb-6">
            Deze gegevens worden weergegeven in de footer van de website
          </p>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Straatnaam en nummer
              </label>
              <input
                type="text"
                value={contactInfo.address.street}
                onChange={(e) =>
                  setContactInfo({
                    ...contactInfo,
                    address: { ...contactInfo.address, street: e.target.value },
                  })
                }
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="Straatnaam 123"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Postcode en plaats
              </label>
              <input
                type="text"
                value={contactInfo.address.city}
                onChange={(e) =>
                  setContactInfo({
                    ...contactInfo,
                    address: { ...contactInfo.address, city: e.target.value },
                  })
                }
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="1234 AB Stad"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Telefoonnummer
              </label>
              <input
                type="tel"
                value={contactInfo.phone}
                onChange={(e) => setContactInfo({ ...contactInfo, phone: e.target.value })}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="+31 (0)12 345 6789"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                E-mailadres
              </label>
              <input
                type="email"
                value={contactInfo.email}
                onChange={(e) => setContactInfo({ ...contactInfo, email: e.target.value })}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="info@example.nl"
              />
            </div>

            <div className="pt-4 flex justify-end">
              <button
                onClick={handleSave}
                disabled={saving}
                className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:bg-slate-400 disabled:cursor-not-allowed transition-colors"
              >
                {saving ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Opslaan...
                  </>
                ) : (
                  <>
                    <Save className="w-5 h-5" />
                    Opslaan
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <Clock className="w-6 h-6 text-blue-600" />
            <h2 className="text-xl font-bold text-slate-900">Openingstijden</h2>
          </div>
          <p className="text-slate-600 text-sm mb-6">
            Deze tijden worden weergegeven op de contactpagina
          </p>

          <div className="space-y-4">
            {(['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] as const).map((day) => {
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
                <div key={day} className="flex items-center gap-4 p-4 border border-slate-200 rounded-lg">
                  <div className="w-32 font-semibold text-slate-700">{dayNames[day]}</div>

                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={openingHours[day].closed}
                      onChange={(e) =>
                        setOpeningHours({
                          ...openingHours,
                          [day]: { ...openingHours[day], closed: e.target.checked },
                        })
                      }
                      className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-2 focus:ring-blue-500"
                    />
                    <span className="text-sm text-slate-600">Gesloten</span>
                  </label>

                  {!openingHours[day].closed && (
                    <>
                      <div className="flex items-center gap-2">
                        <label className="text-sm text-slate-600">Van:</label>
                        <input
                          type="time"
                          value={openingHours[day].open}
                          onChange={(e) =>
                            setOpeningHours({
                              ...openingHours,
                              [day]: { ...openingHours[day], open: e.target.value },
                            })
                          }
                          className="px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div className="flex items-center gap-2">
                        <label className="text-sm text-slate-600">Tot:</label>
                        <input
                          type="time"
                          value={openingHours[day].close}
                          onChange={(e) =>
                            setOpeningHours({
                              ...openingHours,
                              [day]: { ...openingHours[day], close: e.target.value },
                            })
                          }
                          className="px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">💡 Tips</h3>
          <ul className="text-sm text-blue-800 space-y-2">
            <li>• Wijzigingen worden direct zichtbaar op de website na opslaan</li>
            <li>• Zorg ervoor dat alle velden correct zijn ingevuld</li>
            <li>• Het e-mailadres moet een geldig formaat hebben</li>
            <li>• Vink "Gesloten" aan voor dagen waarop het bedrijf niet open is</li>
          </ul>
        </div>
      </div>
    </AdminLayout>
  );
}
