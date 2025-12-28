import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Users, ArrowRight, BarChart3, CheckCircle, TrendingUp, Clock } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export default function HoeWerkenWij() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-r from-yopex-blue to-yopex-blue-light py-20 px-8">
        <div className="max-w-7xl mx-auto text-center">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-white hover:text-yopex-gold transition-colors mb-8 mx-auto"
          >
            <ArrowLeft className="w-5 h-5" />
            Terug naar home
          </button>
          <h1 className="text-white text-5xl font-bold mb-6">Hoe wij werken</h1>
          <p className="text-white text-2xl mb-4 max-w-3xl mx-auto">
            Volledige logistieke ontzorging. Van import tot levering.
          </p>
          <p className="text-white text-2xl mb-4 max-w-3xl mx-auto">
            Met één aanspreekpunt. Duidelijkheid. Controle. Rust om te groeien.
          </p>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto mt-8">
            Logistiek hoeft geen zorg te zijn. Laat ons de operatie dragen, zodat jij tijd wint om te bouwen.
          </p>
        </div>
      </section>

      <section className="py-20 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                We starten altijd met begrijpen
              </h2>
              <p className="text-xl text-gray-700 leading-relaxed mb-6">
                Elke samenwerking begint met begrijpen — niet met uitvoeren.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Voordat pallets worden verplaatst, leren wij jouw product, markt, volumes en groeiambitie kennen.
                Op basis daarvan ontwerpen wij een logistische inrichting die werkt én schaalbaar meegroeit.
              </p>

              <div className="space-y-4 mt-8">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
                  <p className="text-gray-700">Analyse van productstromen</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
                  <p className="text-gray-700">Inzicht in vraag, seizoenspieken, margestructuren</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
                  <p className="text-gray-700">Gezamenlijk doel: logistiek die rust geeft en groeiruimte creëert</p>
                </div>
              </div>
            </div>

            <div className="rounded-xl overflow-hidden shadow-xl">
              <img
                src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Team collaboration"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-8 bg-gradient-to-br from-slate-50 to-gray-100">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
            Een vaste Operational Account Manager
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-xl text-gray-700 leading-relaxed mb-6">
                Geen versnippering. Geen tien contactpersonen.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                YOPEX werkt met jouw eigen <span className="font-bold text-gray-900">Operational Account Manager</span> — één persoon die intern alles regelt.
                Jij belt één nummer. Hij/zij schakelt met alle interne disciplines.
              </p>

              <div className="bg-white p-8 rounded-xl shadow-md space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
                  <p className="text-gray-700">Coördinatie van Warehousing</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
                  <p className="text-gray-700">Aansturing Fulfilment</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
                  <p className="text-gray-700">Afhandeling Transport, Luchtvracht & Zeevracht</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
                  <p className="text-gray-700">Monitoring van voorraad & performance</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
                  <p className="text-gray-700">Bewaking van SLA en dagelijkse operatie</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
                  <p className="text-gray-700 font-bold">Eén aanspreekpunt, zero ruis</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="text-center mb-8">
                <div className="inline-block bg-gradient-to-r from-yopex-green to-yopex-green-dark text-white px-6 py-3 rounded-lg font-bold text-lg">
                  Klant
                </div>
              </div>

              <div className="flex justify-center mb-6">
                <div className="border-l-2 border-gray-300 h-12"></div>
              </div>

              <div className="text-center mb-8">
                <div className="inline-block bg-gradient-to-r from-yopex-blue to-yopex-blue-light text-white px-6 py-3 rounded-lg font-bold text-lg">
                  <Users className="w-5 h-5 inline mr-2" />
                  Operational Account Manager
                </div>
              </div>

              <div className="flex justify-center mb-6">
                <div className="grid grid-cols-3 gap-2">
                  <div className="border-l-2 border-gray-300 h-12"></div>
                  <div className="border-l-2 border-gray-300 h-12"></div>
                  <div className="border-l-2 border-gray-300 h-12"></div>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="bg-gray-100 px-4 py-3 rounded text-center text-sm font-medium text-gray-700">
                  Warehousing
                </div>
                <div className="bg-gray-100 px-4 py-3 rounded text-center text-sm font-medium text-gray-700">
                  Fulfilment
                </div>
                <div className="bg-gray-100 px-4 py-3 rounded text-center text-sm font-medium text-gray-700">
                  Transport
                </div>
                <div className="bg-gray-100 px-4 py-3 rounded text-center text-sm font-medium text-gray-700">
                  Luchtvracht
                </div>
                <div className="bg-gray-100 px-4 py-3 rounded text-center text-sm font-medium text-gray-700">
                  Zeevracht
                </div>
                <div className="bg-gray-100 px-4 py-3 rounded text-center text-sm font-medium text-gray-700">
                  Customer Service
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-6 text-center">
            Wij ontzorgen de volledige keten
          </h2>
          <p className="text-xl text-center text-gray-700 mb-4 max-w-3xl mx-auto">
            Van fabriek tot eindklant. Eén logistische partner.
          </p>
          <p className="text-lg text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Waar traditionele fulfilment stopt, gaan wij verder. YOPEX neemt desgewenst de volledige supply chain over:
          </p>

          <div className="bg-gradient-to-br from-slate-50 to-gray-100 p-8 md:p-12 rounded-2xl shadow-lg mb-12">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex-1 text-center">
                <div className="bg-white rounded-xl p-6 shadow-md mb-3">
                  <p className="font-bold text-gray-900 text-lg">Productie/Fabrikant</p>
                </div>
              </div>

              <ArrowRight className="w-8 h-8 text-yopex-green hidden md:block" />
              <div className="md:hidden">↓</div>

              <div className="flex-1 text-center">
                <div className="bg-white rounded-xl p-6 shadow-md mb-3">
                  <p className="font-bold text-gray-900 text-lg">Import & Freight</p>
                </div>
              </div>

              <ArrowRight className="w-8 h-8 text-yopex-green hidden md:block" />
              <div className="md:hidden">↓</div>

              <div className="flex-1 text-center">
                <div className="bg-white rounded-xl p-6 shadow-md mb-3">
                  <p className="font-bold text-gray-900 text-lg">Douane</p>
                </div>
              </div>

              <ArrowRight className="w-8 h-8 text-yopex-green hidden md:block" />
              <div className="md:hidden">↓</div>

              <div className="flex-1 text-center">
                <div className="bg-white rounded-xl p-6 shadow-md mb-3">
                  <p className="font-bold text-gray-900 text-lg">Inbound</p>
                </div>
              </div>
            </div>

            <div className="flex justify-center my-6">
              <div className="md:hidden">↓</div>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-between gap-6 mt-6">
              <div className="flex-1 text-center">
                <div className="bg-white rounded-xl p-6 shadow-md mb-3">
                  <p className="font-bold text-gray-900 text-lg">Warehousing</p>
                </div>
              </div>

              <ArrowRight className="w-8 h-8 text-yopex-green hidden md:block" />
              <div className="md:hidden">↓</div>

              <div className="flex-1 text-center">
                <div className="bg-white rounded-xl p-6 shadow-md mb-3">
                  <p className="font-bold text-gray-900 text-lg">Fulfilment</p>
                </div>
              </div>

              <ArrowRight className="w-8 h-8 text-yopex-green hidden md:block" />
              <div className="md:hidden">↓</div>

              <div className="flex-1 text-center">
                <div className="bg-white rounded-xl p-6 shadow-md mb-3">
                  <p className="font-bold text-gray-900 text-lg">Transport</p>
                </div>
              </div>

              <ArrowRight className="w-8 h-8 text-yopex-green hidden md:block" />
              <div className="md:hidden">↓</div>

              <div className="flex-1 text-center">
                <div className="bg-white rounded-xl p-6 shadow-md mb-3">
                  <p className="font-bold text-gray-900 text-lg">Retouren</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <div className="bg-white border-2 border-gray-200 p-6 rounded-xl">
              <CheckCircle className="w-8 h-8 text-yopex-green mb-3" />
              <p className="font-semibold text-gray-900 mb-2">Wereldwijde import en freight-bookings</p>
            </div>
            <div className="bg-white border-2 border-gray-200 p-6 rounded-xl">
              <CheckCircle className="w-8 h-8 text-yopex-green mb-3" />
              <p className="font-semibold text-gray-900 mb-2">Douane & documentatieafhandeling</p>
            </div>
            <div className="bg-white border-2 border-gray-200 p-6 rounded-xl">
              <CheckCircle className="w-8 h-8 text-yopex-green mb-3" />
              <p className="font-semibold text-gray-900 mb-2">Lossen, inbound & kwaliteitscontrole</p>
            </div>
            <div className="bg-white border-2 border-gray-200 p-6 rounded-xl">
              <CheckCircle className="w-8 h-8 text-yopex-green mb-3" />
              <p className="font-semibold text-gray-900 mb-2">Opslag, orderverwerking & fulfilment</p>
            </div>
            <div className="bg-white border-2 border-gray-200 p-6 rounded-xl">
              <CheckCircle className="w-8 h-8 text-yopex-green mb-3" />
              <p className="font-semibold text-gray-900 mb-2">Transport nationaal en internationaal</p>
            </div>
            <div className="bg-white border-2 border-gray-200 p-6 rounded-xl">
              <CheckCircle className="w-8 h-8 text-yopex-green mb-3" />
              <p className="font-semibold text-gray-900 mb-2">Retourmanagement & aftercare</p>
            </div>
          </div>

          <div className="mt-12 text-center max-w-3xl mx-auto">
            <p className="text-xl text-gray-700 leading-relaxed">
              De ondernemer hoeft geen schakels meer te managen.<br />
              <span className="font-bold text-gray-900">Wij sturen — jij groeit.</span>
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 px-8 bg-gradient-to-br from-slate-50 to-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="rounded-xl overflow-hidden shadow-xl order-2 lg:order-1">
              <img
                src="https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Data monitoring"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="order-1 lg:order-2">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Actieve monitoring & vooruitdenken
              </h2>
              <p className="text-xl text-gray-700 leading-relaxed mb-6">
                Je krijgt realtime inzicht, maar vooral: je hoeft niet achter je logistiek aan.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                Wij monitoren actief en grijpen in voordat er problemen ontstaan.
              </p>

              <div className="space-y-6">
                <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-yopex-green">
                  <div className="flex items-start gap-3">
                    <BarChart3 className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-bold text-gray-900 mb-1">Voorraadmanagement</p>
                      <p className="text-gray-700">Voorraad daalt richting minimum → wij melden en adviseren bijbestellen</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-amber-500">
                  <div className="flex items-start gap-3">
                    <Clock className="w-6 h-6 text-amber-500 flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-bold text-gray-900 mb-1">Proactief transportbeheer</p>
                      <p className="text-gray-700">Transport vertraagt → wij schakelen met carriers, jij hoeft niet te bellen</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-yopex-green">
                  <div className="flex items-start gap-3">
                    <TrendingUp className="w-6 h-6 text-yopex-gold flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-bold text-gray-900 mb-1">Schaalbare capaciteit</p>
                      <p className="text-gray-700">Orders stijgen → wij schalen capaciteit mee zonder dat jij mensen moet zoeken</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 bg-gradient-to-r from-yopex-blue to-yopex-blue-light p-6 rounded-xl">
                <p className="text-white text-xl font-bold text-center">
                  Logistiek wordt voorspelbaar in plaats van reactief.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-8 bg-gradient-to-r from-yopex-blue to-yopex-blue-light">
        <div className="max-w-6xl mx-auto text-center text-white">
          <h2 className="text-5xl font-bold mb-8">Het resultaat voor jou</h2>
          <p className="text-3xl font-bold mb-6 text-yopex-gold">
            Meer focus. Minder druk. Snellere groei.
          </p>
          <p className="text-xl leading-relaxed mb-12 max-w-3xl mx-auto">
            Door jouw logistiek bij YOPEX onder te brengen, ontstaat ruimte.<br />
            Ruimte om te verkopen. Om te bouwen. Om door te ontwikkelen.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            <div className="bg-white bg-opacity-10 p-8 rounded-xl backdrop-blur-sm">
              <TrendingUp className="w-12 h-12 text-yopex-gold mb-4 mx-auto" />
              <p className="text-xl font-bold mb-3">Meer tijd voor sales & marketing</p>
              <p className="text-gray-200">Focus op groei in plaats van operationele issues</p>
            </div>

            <div className="bg-white bg-opacity-10 p-8 rounded-xl backdrop-blur-sm">
              <Users className="w-12 h-12 text-yopex-gold mb-4 mx-auto" />
              <p className="text-xl font-bold mb-3">Geen werving, planning, ziekte- of capaciteitsrisico</p>
              <p className="text-gray-200">Wij regelen de mensen en capaciteit</p>
            </div>

            <div className="bg-white bg-opacity-10 p-8 rounded-xl backdrop-blur-sm">
              <CheckCircle className="w-12 h-12 text-yopex-gold mb-4 mx-auto" />
              <p className="text-xl font-bold mb-3">Logistiek die schaalbaar meebeweegt met groei</p>
              <p className="text-gray-200">Flexibele oplossingen die groeien met je bedrijf</p>
            </div>

            <div className="bg-white bg-opacity-10 p-8 rounded-xl backdrop-blur-sm">
              <Clock className="w-12 h-12 text-yopex-gold mb-4 mx-auto" />
              <p className="text-xl font-bold mb-3">Operationele rust — commerciële vrijheid</p>
              <p className="text-gray-200">Focus op wat jij het beste doet</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-slate-50 to-gray-100 py-20 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Wil je ontdekken wat logistieke rust en schaalbaar groeien voor jouw bedrijf betekent?
          </h2>
          <p className="text-xl text-gray-700 mb-12">
            We laten het je graag zien — praktisch, transparant en zonder verplichting.
          </p>

          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <button
              onClick={() => navigate('/contact')}
              className="inline-block bg-gradient-to-r from-yopex-blue to-yopex-blue-light hover:from-yopex-blue-light hover:to-yopex-blue text-white font-bold py-6 px-12 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg text-xl min-w-[280px] text-center"
            >
              Plan een kennismakingsgesprek
            </button>
            <button
              onClick={() => navigate('/offerte-aanvragen')}
              className="inline-block bg-gradient-to-r from-yopex-green to-yopex-green-dark hover:from-yopex-green-light hover:to-yopex-green-dark text-white font-bold py-6 px-12 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg text-xl min-w-[280px] text-center"
            >
              Vraag kostenindicatie aan
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
