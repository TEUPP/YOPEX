import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { analytics } from '../lib/analytics';
import { useLanguage } from '../i18n/LanguageContext';

export default function OfferteAanvragen() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [formStarted, setFormStarted] = useState(false);
  const [formData, setFormData] = useState({
    bedrijfsnaam: '',
    contactpersoon: '',
    email: '',
    telefoonnummer: '',
    vestigingslanden: [] as string[],
    branche: '',
    website: '',

    opslagGemiddeld: '',
    opslagMinimaal: '',
    opslagMaximaal: '',
    verwachteGroei: '',
    voorraadbuffers: '',

    inboundZendingen: '',
    palletsPerInbound: '',
    maxPalletsInbound: '',
    typeLevering: [] as string[],
    levervensters: '',
    lossnelheid: '',

    typePallets: '',
    afwijkendePallets: '',
    gewichtPerPallet: '',
    pallethoogte: '',
    aantalSKU: '',
    typeGoederen: '',

    batchRegistratie: '',
    thtRegistratie: '',
    serienummerRegistratie: '',
    lottracking: '',
    rapportages: '',

    uitgiftevolgorde: '',

    ordersPerMaand: '',
    orderregelsGemiddeld: '',
    orderregelsMaximaal: '',
    piekdagen: '',
    cutoffTijd: '',
    gewensteLevertijd: '',

    pickeenheden: [] as string[],
    verdelingPickeenheden: '',
    crossDocking: '',

    vasServices: [] as string[],
    vasAantalPerMaand: '',

    typeVerpakking: [] as string[],
    specifiekeVerpakkingswensen: '',
    verzendwijze: [] as string[],
    voorkeursvervoerders: '',

    gevaarlijkeStoffen: '',
    adrKlasse: '',
    speciaaleVeiligheid: '',

    duurzaamheidPrioriteit: '',
    co2Reductie: false,
    gerecycledeVerpakking: false,
    elektrischTransport: false,
    duurzameOpslag: false,

    wmsErpSysteem: '',
    koppeling: [] as string[],
    realtimeVoorraad: '',

    startdatum: '',
    contractduur: '',
    volumeOntwikkelplan: '',

    aanvullendeEisen: '',
    doorslaggevendeFactor: '',
  });

  const [errors, setErrors] = useState({
    step1: false,
  });

  useEffect(() => {
    return () => {
      if (formStarted && !submitted) {
        const fieldsFilled: Record<string, boolean> = {};
        Object.entries(formData).forEach(([key, value]) => {
          if (Array.isArray(value)) {
            fieldsFilled[key] = value.length > 0;
          } else if (typeof value === 'boolean') {
            fieldsFilled[key] = value;
          } else {
            fieldsFilled[key] = value !== '';
          }
        });

        analytics.trackFormAbandonment('offerte-aanvraag', fieldsFilled);
      }
    };
  }, [formStarted, submitted, formData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;

    if (!formStarted) {
      setFormStarted(true);
      analytics.trackFormStart('offerte-aanvraag');
    }

    analytics.trackFormField('offerte-aanvraag', name);

    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({
        ...prev,
        [name]: checked
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleArrayToggle = (fieldName: string, value: string) => {
    setFormData(prev => {
      const currentArray = prev[fieldName as keyof typeof formData] as string[];
      const newArray = currentArray.includes(value)
        ? currentArray.filter(v => v !== value)
        : [...currentArray, value];
      return { ...prev, [fieldName]: newArray };
    });
  };

  const validateStep = (step: number): boolean => {
    if (step === 1) {
      const isValid = formData.bedrijfsnaam && formData.contactpersoon && formData.email && formData.telefoonnummer;
      setErrors(prev => ({ ...prev, step1: !isValid }));
      return !!isValid;
    }
    return true;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBack = () => {
    setCurrentStep(prev => prev - 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateStep(1)) {
      setCurrentStep(1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    try {
      analytics.trackFormSubmission('offerte-aanvraag', {
        bedrijfsnaam: formData.bedrijfsnaam,
        branche: formData.branche,
      });

      const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/offerte-aanvraag`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        await analytics.trackLead({
          email: formData.email,
          company_name: formData.bedrijfsnaam,
          phone: formData.telefoonnummer,
          lead_source: 'offerte-aanvraag',
          conversion_page: '/offerte-aanvragen',
          metadata: {
            branche: formData.branche,
            contactpersoon: formData.contactpersoon,
          },
        });

        setSubmitted(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const errorData = await response.json();
        console.error('Server error:', errorData);
        alert('Er is een fout opgetreden bij het verzenden. Probeer het opnieuw.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Er is een fout opgetreden bij het verzenden. Probeer het opnieuw.');
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
        <section className="bg-gradient-to-r from-yopex-blue to-yopex-green py-8 px-8">
          <div className="max-w-7xl mx-auto">
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-2 text-white hover:text-gray-200 transition-colors mb-6"
            >
              <ArrowLeft className="w-5 h-5" />
              Terug naar home
            </button>
            <h1 className="text-white text-4xl font-bold">Offerte Aanvragen</h1>
          </div>
        </section>

        <section className="py-16 px-8">
          <div className="max-w-3xl mx-auto text-center">
            <CheckCircle2 className="w-20 h-20 text-yopex-green mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Bedankt voor uw aanvraag!</h2>
            <p className="text-lg text-gray-700 mb-8">
              We hebben uw aanvraag succesvol ontvangen. Ons team neemt binnen 2 werkdagen contact met u op.
            </p>
            <p className="text-gray-600 mb-8">
              U ontvangt een bevestigingsmail met een overzicht van uw aanvraag.
            </p>
            <button
              onClick={() => navigate('/')}
              className="bg-gradient-to-r from-yopex-green to-yopex-green-dark hover:from-yopex-gold hover:to-yopex-gold-dark text-white font-bold py-3 px-8 rounded-xl transition-all transform hover:scale-105 shadow-md"
            >
              Terug naar home
            </button>
          </div>
        </section>
      </div>
    );
  }

  const totalSteps = 8;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <section className="bg-gradient-to-r from-yopex-blue to-yopex-green py-8 px-8">
        <div className="max-w-7xl mx-auto">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-white hover:text-gray-200 transition-colors mb-6"
          >
            <ArrowLeft className="w-5 h-5" />
            Terug naar home
          </button>
          <h1 className="text-white text-4xl font-bold">Logistieke Intake Vragenlijst</h1>
          <p className="text-white text-lg mt-4">Vul onderstaande vragenlijst zo compleet mogelijk in voor een nauwkeurige offerte.</p>
        </div>
      </section>

      <section className="py-16 px-8">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Stap {currentStep} van {totalSteps}</span>
              <span className="text-sm font-medium text-gray-700">{Math.round((currentStep / totalSteps) * 100)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-yopex-green to-yopex-green-dark h-2 rounded-full transition-all duration-300"
                style={{ width: `${(currentStep / totalSteps) * 100}%` }}
              ></div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
            <form onSubmit={handleSubmit}>
              {currentStep === 1 && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">1. Bedrijfsgegevens</h2>
                  {errors.step1 && (
                    <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                      Vul alle verplichte velden in (*)
                    </div>
                  )}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Bedrijfsnaam *
                      </label>
                      <input
                        type="text"
                        name="bedrijfsnaam"
                        required
                        value={formData.bedrijfsnaam}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yopex-green focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Contactpersoon *
                      </label>
                      <input
                        type="text"
                        name="contactpersoon"
                        required
                        value={formData.contactpersoon}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yopex-green focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        E-mailadres *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yopex-green focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Telefoonnummer *
                      </label>
                      <input
                        type="tel"
                        name="telefoonnummer"
                        required
                        value={formData.telefoonnummer}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yopex-green focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Vestigingsland(en)
                      </label>
                      <div className="space-y-2">
                        {['Nederland', 'België', 'Duitsland', 'Frankrijk', 'Overig'].map(land => (
                          <label key={land} className="flex items-center">
                            <input
                              type="checkbox"
                              checked={formData.vestigingslanden.includes(land)}
                              onChange={() => handleArrayToggle('vestigingslanden', land)}
                              className="w-4 h-4 text-yopex-green rounded focus:ring-yopex-green"
                            />
                            <span className="ml-2 text-gray-700">{land}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Branche / Type Business
                      </label>
                      <input
                        type="text"
                        name="branche"
                        value={formData.branche}
                        onChange={handleChange}
                        placeholder="Bijv: E-commerce, Retail, Food & Beverage"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yopex-green focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Website
                      </label>
                      <input
                        type="url"
                        name="website"
                        value={formData.website}
                        onChange={handleChange}
                        placeholder="https://"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yopex-green focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">2. Opslag - Capaciteit & Bezetting</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Gemiddelde opslag (aantal pallets)
                      </label>
                      <input
                        type="number"
                        name="opslagGemiddeld"
                        value={formData.opslagGemiddeld}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yopex-green focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Minimale opslag (aantal pallets)
                      </label>
                      <input
                        type="number"
                        name="opslagMinimaal"
                        value={formData.opslagMinimaal}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yopex-green focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Maximale opslag (aantal pallets)
                      </label>
                      <input
                        type="number"
                        name="opslagMaximaal"
                        value={formData.opslagMaximaal}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yopex-green focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Verwachte groei komende 12 maanden (%)
                      </label>
                      <input
                        type="text"
                        name="verwachteGroei"
                        value={formData.verwachteGroei}
                        onChange={handleChange}
                        placeholder="Bijv: 20%"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yopex-green focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Benodigde vrije voorraadbuffers
                      </label>
                      <textarea
                        name="voorraadbuffers"
                        rows={3}
                        value={formData.voorraadbuffers}
                        onChange={handleChange}
                        placeholder="Beschrijf eventuele buffer-eisen"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yopex-green focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">3. Inslag (Inbound) & Type Goederen</h2>
                  <div className="space-y-6">
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-gray-800">Inbound</h3>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Aantal inbound zendingen per week
                        </label>
                        <input
                          type="number"
                          name="inboundZendingen"
                          value={formData.inboundZendingen}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yopex-green focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Gemiddeld aantal pallets per inbound
                        </label>
                        <input
                          type="number"
                          name="palletsPerInbound"
                          value={formData.palletsPerInbound}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yopex-green focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Maximaal aantal pallets per inbound
                        </label>
                        <input
                          type="number"
                          name="maxPalletsInbound"
                          value={formData.maxPalletsInbound}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yopex-green focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Type levering
                        </label>
                        <div className="space-y-2">
                          {['Vrachtwagen (volle lading)', 'LTL (minder dan volle lading)', 'Container', 'Koerier'].map(type => (
                            <label key={type} className="flex items-center">
                              <input
                                type="checkbox"
                                checked={formData.typeLevering.includes(type)}
                                onChange={() => handleArrayToggle('typeLevering', type)}
                                className="w-4 h-4 text-yopex-green rounded focus:ring-yopex-green"
                              />
                              <span className="ml-2 text-gray-700">{type}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-gray-800">Type Goederen</h3>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Type pallets
                        </label>
                        <select
                          name="typePallets"
                          value={formData.typePallets}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yopex-green focus:border-transparent"
                        >
                          <option value="">Selecteer...</option>
                          <option value="Europallet (120x80cm)">Europallet (120x80cm)</option>
                          <option value="Blokpallet (120x100cm)">Blokpallet (120x100cm)</option>
                          <option value="Overig">Overig</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Gemiddeld gewicht per pallet (kg)
                        </label>
                        <input
                          type="number"
                          name="gewichtPerPallet"
                          value={formData.gewichtPerPallet}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yopex-green focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Maximale pallethoogte (cm)
                        </label>
                        <input
                          type="number"
                          name="pallethoogte"
                          value={formData.pallethoogte}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yopex-green focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Aantal verschillende SKU's/artikelen
                        </label>
                        <input
                          type="number"
                          name="aantalSKU"
                          value={formData.aantalSKU}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yopex-green focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Type goederen
                        </label>
                        <input
                          type="text"
                          name="typeGoederen"
                          value={formData.typeGoederen}
                          onChange={handleChange}
                          placeholder="Bijv: Elektronica, Mode, FMCG"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yopex-green focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 4 && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">4. Orderverwerking (Outbound)</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Aantal orders per maand
                      </label>
                      <input
                        type="number"
                        name="ordersPerMaand"
                        value={formData.ordersPerMaand}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yopex-green focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Gemiddeld aantal orderregels per order
                      </label>
                      <input
                        type="number"
                        name="orderregelsGemiddeld"
                        value={formData.orderregelsGemiddeld}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yopex-green focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Maximaal aantal orderregels per order
                      </label>
                      <input
                        type="number"
                        name="orderregelsMaximaal"
                        value={formData.orderregelsMaximaal}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yopex-green focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Piekdagen (bijv. Black Friday, seizoen)
                      </label>
                      <input
                        type="text"
                        name="piekdagen"
                        value={formData.piekdagen}
                        onChange={handleChange}
                        placeholder="Beschrijf piekperiodes"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yopex-green focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Cut-off tijd voor same-day verzending
                      </label>
                      <input
                        type="time"
                        name="cutoffTijd"
                        value={formData.cutoffTijd}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yopex-green focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Gewenste levertijd
                      </label>
                      <select
                        name="gewensteLevertijd"
                        value={formData.gewensteLevertijd}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yopex-green focus:border-transparent"
                      >
                        <option value="">Selecteer...</option>
                        <option value="Same-day">Same-day</option>
                        <option value="Next-day">Next-day</option>
                        <option value="2-3 dagen">2-3 dagen</option>
                        <option value="Standaard (3-5 dagen)">Standaard (3-5 dagen)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Pickeenheden
                      </label>
                      <div className="space-y-2">
                        {['Volle pallets', 'Dozen', 'Stuks', 'Sets'].map(eenheid => (
                          <label key={eenheid} className="flex items-center">
                            <input
                              type="checkbox"
                              checked={formData.pickeenheden.includes(eenheid)}
                              onChange={() => handleArrayToggle('pickeenheden', eenheid)}
                              className="w-4 h-4 text-yopex-green rounded focus:ring-yopex-green"
                            />
                            <span className="ml-2 text-gray-700">{eenheid}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 5 && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">5. Value Added Services & Verpakking</h2>
                  <div className="space-y-6">
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-gray-800">Value Added Services (VAS)</h3>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          VAS Services
                        </label>
                        <div className="space-y-2">
                          {['Labeling', 'Kitting/assemblage', 'Retourafhandeling', 'Herverpakken', 'Stickering', 'Display-bouw'].map(service => (
                            <label key={service} className="flex items-center">
                              <input
                                type="checkbox"
                                checked={formData.vasServices.includes(service)}
                                onChange={() => handleArrayToggle('vasServices', service)}
                                className="w-4 h-4 text-yopex-green rounded focus:ring-yopex-green"
                              />
                              <span className="ml-2 text-gray-700">{service}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Gemiddeld aantal VAS-activiteiten per maand
                        </label>
                        <input
                          type="number"
                          name="vasAantalPerMaand"
                          value={formData.vasAantalPerMaand}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yopex-green focus:border-transparent"
                        />
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-gray-800">Verpakking & Verzending</h3>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Type verpakking
                        </label>
                        <div className="space-y-2">
                          {['Dozen', 'Enveloppen', 'Pallets', 'Custom verpakking'].map(type => (
                            <label key={type} className="flex items-center">
                              <input
                                type="checkbox"
                                checked={formData.typeVerpakking.includes(type)}
                                onChange={() => handleArrayToggle('typeVerpakking', type)}
                                className="w-4 h-4 text-yopex-green rounded focus:ring-yopex-green"
                              />
                              <span className="ml-2 text-gray-700">{type}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Speciale verpakkingswensen
                        </label>
                        <textarea
                          name="specifiekeVerpakkingswensen"
                          rows={3}
                          value={formData.specifiekeVerpakkingswensen}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yopex-green focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Verzendwijze
                        </label>
                        <div className="space-y-2">
                          {['Pakket', 'Pallet', 'Express', 'Standaard'].map(wijze => (
                            <label key={wijze} className="flex items-center">
                              <input
                                type="checkbox"
                                checked={formData.verzendwijze.includes(wijze)}
                                onChange={() => handleArrayToggle('verzendwijze', wijze)}
                                className="w-4 h-4 text-yopex-green rounded focus:ring-yopex-green"
                              />
                              <span className="ml-2 text-gray-700">{wijze}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Voorkeursvervoerders
                        </label>
                        <input
                          type="text"
                          name="voorkeursvervoerders"
                          value={formData.voorkeursvervoerders}
                          onChange={handleChange}
                          placeholder="Bijv: PostNL, DHL, DPD"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yopex-green focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 6 && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">6. Administratie & IT Koppelingen</h2>
                  <div className="space-y-6">
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-gray-800">Administratie & Registratie</h3>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Batchregistratie vereist?
                        </label>
                        <select
                          name="batchRegistratie"
                          value={formData.batchRegistratie}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yopex-green focus:border-transparent"
                        >
                          <option value="">Selecteer...</option>
                          <option value="Ja">Ja</option>
                          <option value="Nee">Nee</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          THT/TGT-registratie vereist?
                        </label>
                        <select
                          name="thtRegistratie"
                          value={formData.thtRegistratie}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yopex-green focus:border-transparent"
                        >
                          <option value="">Selecteer...</option>
                          <option value="Ja">Ja</option>
                          <option value="Nee">Nee</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Serienummerregistratie vereist?
                        </label>
                        <select
                          name="serienummerRegistratie"
                          value={formData.serienummerRegistratie}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yopex-green focus:border-transparent"
                        >
                          <option value="">Selecteer...</option>
                          <option value="Ja">Ja</option>
                          <option value="Nee">Nee</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-gray-800">IT & Koppelingen</h3>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          WMS/ERP-systeem
                        </label>
                        <input
                          type="text"
                          name="wmsErpSysteem"
                          value={formData.wmsErpSysteem}
                          onChange={handleChange}
                          placeholder="Bijv: SAP, Microsoft Dynamics, Exact"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yopex-green focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Koppeling gewenst via
                        </label>
                        <div className="space-y-2">
                          {['API', 'EDI', 'CSV/Excel export', 'Webshop plugin'].map(koppeling => (
                            <label key={koppeling} className="flex items-center">
                              <input
                                type="checkbox"
                                checked={formData.koppeling.includes(koppeling)}
                                onChange={() => handleArrayToggle('koppeling', koppeling)}
                                className="w-4 h-4 text-yopex-green rounded focus:ring-yopex-green"
                              />
                              <span className="ml-2 text-gray-700">{koppeling}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Realtime voorraadinzage vereist?
                        </label>
                        <select
                          name="realtimeVoorraad"
                          value={formData.realtimeVoorraad}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yopex-green focus:border-transparent"
                        >
                          <option value="">Selecteer...</option>
                          <option value="Ja">Ja</option>
                          <option value="Nee">Nee</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 7 && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">7. Duurzaamheid & Gevaarlijke Stoffen</h2>
                  <div className="space-y-6">
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-gray-800">Duurzaamheid</h3>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Duurzaamheidsprioriteit (1-5, waarbij 5 = zeer belangrijk)
                        </label>
                        <select
                          name="duurzaamheidPrioriteit"
                          value={formData.duurzaamheidPrioriteit}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yopex-green focus:border-transparent"
                        >
                          <option value="">Selecteer...</option>
                          <option value="1">1 - Niet belangrijk</option>
                          <option value="2">2 - Weinig belangrijk</option>
                          <option value="3">3 - Neutraal</option>
                          <option value="4">4 - Belangrijk</option>
                          <option value="5">5 - Zeer belangrijk</option>
                        </select>
                      </div>
                      <div className="space-y-3">
                        <label className="flex items-center">
                          <input
                            type="checkbox"
                            name="co2Reductie"
                            checked={formData.co2Reductie}
                            onChange={handleChange}
                            className="w-4 h-4 text-yopex-green rounded focus:ring-yopex-green"
                          />
                          <span className="ml-2 text-gray-700">CO₂-reductie belangrijk</span>
                        </label>
                        <label className="flex items-center">
                          <input
                            type="checkbox"
                            name="gerecycledeVerpakking"
                            checked={formData.gerecycledeVerpakking}
                            onChange={handleChange}
                            className="w-4 h-4 text-yopex-green rounded focus:ring-yopex-green"
                          />
                          <span className="ml-2 text-gray-700">Gerecyclede verpakking gewenst</span>
                        </label>
                        <label className="flex items-center">
                          <input
                            type="checkbox"
                            name="elektrischTransport"
                            checked={formData.elektrischTransport}
                            onChange={handleChange}
                            className="w-4 h-4 text-yopex-green rounded focus:ring-yopex-green"
                          />
                          <span className="ml-2 text-gray-700">Elektrisch transport gewenst</span>
                        </label>
                        <label className="flex items-center">
                          <input
                            type="checkbox"
                            name="duurzameOpslag"
                            checked={formData.duurzameOpslag}
                            onChange={handleChange}
                            className="w-4 h-4 text-yopex-green rounded focus:ring-yopex-green"
                          />
                          <span className="ml-2 text-gray-700">Duurzame opslag belangrijk (zonnepanelen, etc.)</span>
                        </label>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-gray-800">Gevaarlijke Stoffen</h3>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Bevat uw lading gevaarlijke stoffen (ADR)?
                        </label>
                        <select
                          name="gevaarlijkeStoffen"
                          value={formData.gevaarlijkeStoffen}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yopex-green focus:border-transparent"
                        >
                          <option value="">Selecteer...</option>
                          <option value="Ja">Ja</option>
                          <option value="Nee">Nee</option>
                        </select>
                      </div>
                      {formData.gevaarlijkeStoffen === 'Ja' && (
                        <>
                          <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                              ADR-klasse(s)
                            </label>
                            <input
                              type="text"
                              name="adrKlasse"
                              value={formData.adrKlasse}
                              onChange={handleChange}
                              placeholder="Bijv: Klasse 3 - Brandbare vloeistoffen"
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yopex-green focus:border-transparent"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                              Opslag onder speciale veiligheidsvoorschriften?
                            </label>
                            <textarea
                              name="speciaaleVeiligheid"
                              rows={3}
                              value={formData.speciaaleVeiligheid}
                              onChange={handleChange}
                              placeholder="Beschrijf speciale eisen"
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yopex-green focus:border-transparent"
                            />
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 8 && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">8. Contract, Planning & Overig</h2>
                  <div className="space-y-6">
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-gray-800">Contract & Planning</h3>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Gewenste startdatum samenwerking
                        </label>
                        <input
                          type="date"
                          name="startdatum"
                          value={formData.startdatum}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yopex-green focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Gewenste contractduur
                        </label>
                        <select
                          name="contractduur"
                          value={formData.contractduur}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yopex-green focus:border-transparent"
                        >
                          <option value="">Selecteer...</option>
                          <option value="6 maanden">6 maanden</option>
                          <option value="1 jaar">1 jaar</option>
                          <option value="2 jaar">2 jaar</option>
                          <option value="3+ jaar">3+ jaar</option>
                          <option value="Onbepaald">Onbepaald</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Verwacht volume-ontwikkelplan
                        </label>
                        <textarea
                          name="volumeOntwikkelplan"
                          rows={3}
                          value={formData.volumeOntwikkelplan}
                          onChange={handleChange}
                          placeholder="Beschrijf uw groeiplannen en volumeverwachtingen"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yopex-green focus:border-transparent"
                        />
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-gray-800">Overige Informatie</h3>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Aanvullende eisen of bijzonderheden
                        </label>
                        <textarea
                          name="aanvullendeEisen"
                          rows={4}
                          value={formData.aanvullendeEisen}
                          onChange={handleChange}
                          placeholder="Beschrijf eventuele aanvullende wensen, eisen of bijzonderheden"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yopex-green focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Wat is voor u de doorslaggevende factor bij het kiezen van een logistieke partner?
                        </label>
                        <textarea
                          name="doorslaggevendeFactor"
                          rows={3}
                          value={formData.doorslaggevendeFactor}
                          onChange={handleChange}
                          placeholder="Bijv: Prijs, kwaliteit, flexibiliteit, snelheid, ervaring in de branche"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yopex-green focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-8 flex justify-between">
                {currentStep > 1 && (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-3 px-8 rounded-xl transition-all"
                  >
                    Vorige
                  </button>
                )}
                {currentStep < totalSteps ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="ml-auto bg-gradient-to-r from-yopex-green to-yopex-green-dark hover:from-yopex-gold hover:to-yopex-gold-dark text-white font-bold py-3 px-8 rounded-xl transition-all transform hover:scale-105 shadow-md"
                  >
                    Volgende
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="ml-auto bg-gradient-to-r from-yopex-green to-yopex-green-dark hover:from-yopex-gold hover:to-yopex-gold-dark text-white font-bold py-3 px-8 rounded-xl transition-all transform hover:scale-105 shadow-md"
                  >
                    Verstuur Aanvraag
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
