import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Package, Zap, Box, Truck, RotateCcw, BarChart3, CheckCircle2, Sparkles, TrendingUp } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export default function Fulfilment() {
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
          <h1 className="text-white text-4xl font-bold">{t.services.fulfilment.title}</h1>
          <p className="text-white text-lg mt-4 max-w-3xl">
            Van bestelling tot levering perfect geregeld
          </p>
        </div>
      </section>

      <section className="py-16 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-4xl">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Een goede eerste indruk maak je maar één keer. Bij YOPEX zorgen wij ervoor dat elke bestelling die jouw klant plaatst <strong>snel, correct en professioneel</strong> de deur uitgaat. Ons fulfilmentproces is volledig ingericht op betrouwbaarheid, schaalbaarheid en merkbeleving.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Wij nemen de complete orderverwerking van je over: van <strong>picken en verpakken tot verzenden, retouren en klantenservice-ondersteuning</strong>.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Geautomatiseerde orderverwerking</h2>
          <p className="text-gray-700 mb-8 leading-relaxed max-w-3xl">
            Bestellingen vanuit jouw webshop, marketplace of verkoopkanaal worden automatisch ingeladen in ons systeem. Wij verzorgen:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="flex gap-4 items-start bg-white p-4 rounded-xl shadow-sm">
              <Zap className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-gray-800 mb-1">Orderpicking met handscanners</h3>
                <p className="text-gray-700">Nauwkeurig en efficiënt pickproces</p>
              </div>
            </div>
            <div className="flex gap-4 items-start bg-white p-4 rounded-xl shadow-sm">
              <Box className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-gray-800 mb-1">Verpakking op maat per merk</h3>
                <p className="text-gray-700">Elk merk krijgt zijn eigen verpakkingsinstructies</p>
              </div>
            </div>
            <div className="flex gap-4 items-start bg-white p-4 rounded-xl shadow-sm">
              <Package className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-gray-800 mb-1">Labelgeneratie en verzending</h3>
                <p className="text-gray-700">Automatische labels voor alle carriers</p>
              </div>
            </div>
            <div className="flex gap-4 items-start bg-white p-4 rounded-xl shadow-sm">
              <Truck className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-gray-800 mb-1">Track & trace koppelingen</h3>
                <p className="text-gray-700">Volledige zichtbaarheid van alle zendingen</p>
              </div>
            </div>
            <div className="flex gap-4 items-start bg-white p-4 rounded-xl shadow-sm md:col-span-2">
              <CheckCircle2 className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-gray-800 mb-1">Automatische statusupdates</h3>
                <p className="text-gray-700">Klanten worden automatisch geïnformeerd</p>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-r from-yopex-blue to-yopex-blue-light text-white p-6 rounded-xl max-w-3xl">
            <p className="font-semibold">
              Alles verloopt snel, foutloos en volledig geautomatiseerd. Zo voorkom je fouten, vertraging en onnodige handmatige handelingen.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="rounded-xl overflow-hidden shadow-md h-80">
              <img
                src="https://images.pexels.com/photos/4246120/pexels-photo-4246120.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Verpakken van orders"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Verpakken met oog voor jouw merk</h2>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Elke bestelling is een verlengstuk van jouw merk. Daarom bieden wij:
              </p>
              <div className="space-y-3">
                <div className="flex gap-3 items-center">
                  <Sparkles className="w-5 h-5 text-yopex-green flex-shrink-0" />
                  <span className="text-gray-800 font-semibold">Branded verpakkingen</span>
                </div>
                <div className="flex gap-3 items-center">
                  <CheckCircle2 className="w-5 h-5 text-yopex-green flex-shrink-0" />
                  <span className="text-gray-800 font-semibold">Duurzaam vulmateriaal</span>
                </div>
                <div className="flex gap-3 items-center">
                  <Box className="w-5 h-5 text-yopex-green flex-shrink-0" />
                  <span className="text-gray-800 font-semibold">Bundeling en kitting</span>
                </div>
                <div className="flex gap-3 items-center">
                  <Package className="w-5 h-5 text-yopex-green flex-shrink-0" />
                  <span className="text-gray-800 font-semibold">Promotiemateriaal toevoegen</span>
                </div>
                <div className="flex gap-3 items-center">
                  <Zap className="w-5 h-5 text-yopex-green flex-shrink-0" />
                  <span className="text-gray-800 font-semibold">Klantspecifieke instructies per zending</span>
                </div>
              </div>
              <div className="mt-6 bg-gray-50 p-6 rounded-xl border-l-4 border-yopex-green">
                <p className="text-gray-800 font-semibold">
                  Zo ontvangt jouw klant niet zomaar een pakket, maar een professionele merkervaring.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Multi-carrier verzending & kostenoptimalisatie</h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Via ons transportplatform worden zendingen automatisch verdeeld over meerdere vervoerders. Op basis van bestemming, snelheid en kosten kiezen wij de beste vervoerder per zending.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow text-center">
              <Truck className="w-12 h-12 text-yopex-green mx-auto mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">Geen vaste afhankelijkheid</h3>
              <p className="text-gray-700 text-sm">Van één vervoerder</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow text-center">
              <BarChart3 className="w-12 h-12 text-yopex-green mx-auto mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">Optimale verzendkosten</h3>
              <p className="text-gray-700 text-sm">Best mogelijke tarieven</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow text-center">
              <Zap className="w-12 h-12 text-yopex-green mx-auto mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">Snelle levertijden</h3>
              <p className="text-gray-700 text-sm">De beste route per pakket</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow text-center">
              <CheckCircle2 className="w-12 h-12 text-yopex-green mx-auto mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">Transparante rapportages</h3>
              <p className="text-gray-700 text-sm">Per carrier inzichtelijk</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Retourverwerking zonder zorgen</h2>
          <p className="text-gray-700 mb-8 leading-relaxed max-w-3xl">
            Retouren horen bij e-commerce, maar hoeven geen hoofdpijn te zijn. YOPEX verzorgt:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex gap-4 items-start bg-gray-50 p-4 rounded-xl">
              <RotateCcw className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-gray-800 mb-1">Ontvangst en controle</h3>
                <p className="text-gray-700">Van alle retourzendingen met kwaliteitscheck</p>
              </div>
            </div>
            <div className="flex gap-4 items-start bg-gray-50 p-4 rounded-xl">
              <Package className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-gray-800 mb-1">Herinslag op voorraad of afkeuring</h3>
                <p className="text-gray-700">Snelle verwerking zodat voorraad klopt</p>
              </div>
            </div>
            <div className="flex gap-4 items-start bg-gray-50 p-4 rounded-xl">
              <BarChart3 className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-gray-800 mb-1">Retourrapportages met redenen</h3>
                <p className="text-gray-700">Inzicht in waarom producten retour komen</p>
              </div>
            </div>
            <div className="flex gap-4 items-start bg-gray-50 p-4 rounded-xl">
              <CheckCircle2 className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-gray-800 mb-1">Klantenservice-afstemming</h3>
                <p className="text-gray-700">Waar gewenst direct contact met klant</p>
              </div>
            </div>
          </div>
          <p className="mt-8 text-gray-700 leading-relaxed max-w-3xl">
            Zo blijft jouw voorraad kloppend en houd je <strong>grip op retourkosten</strong>.
          </p>
        </div>
      </section>

      <section className="py-16 px-8 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-4xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Fulfilment dat meegroeit met jouw volumes</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Ons fulfilmentmodel is volledig schaalbaar. Of je nu 10, 1.000 of 10.000 orders per maand verwerkt: wij schalen capaciteit, personeel en systemen naadloos met je mee.
            </p>
            <div className="flex gap-4 items-center mb-6">
              <TrendingUp className="w-12 h-12 text-yopex-green" />
              <p className="text-gray-700 text-lg">
                <strong>Geen vaste limieten, geen groeistops.</strong>
              </p>
            </div>
            <div className="bg-gradient-to-r from-yopex-green to-yopex-green-dark text-white p-6 rounded-xl">
              <p className="text-xl font-bold">
                Jij kunt zonder operationele stress blijven groeien.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 lg:p-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Volledig inzicht via dashboards & rapportages</h2>
            <p className="text-center text-gray-700 mb-8 max-w-3xl mx-auto">
              Via Power BI dashboards krijg je realtime inzicht in:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="flex gap-4 items-start">
                <BarChart3 className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-gray-800">Aantal orders</h3>
                  <p className="text-gray-700 text-sm">Per dag, week en maand</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <Truck className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-gray-800">Verzendprestaties</h3>
                  <p className="text-gray-700 text-sm">Levertijden en betrouwbaarheid</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <CheckCircle2 className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-gray-800">Foutpercentages</h3>
                  <p className="text-gray-700 text-sm">Kwaliteit per orderregel</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <RotateCcw className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-gray-800">Retourpercentages</h3>
                  <p className="text-gray-700 text-sm">Met redenen per product</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <BarChart3 className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-gray-800">Kosten per order</h3>
                  <p className="text-gray-700 text-sm">Volledige transparantie</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <TrendingUp className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-gray-800">Groei-analyses</h3>
                  <p className="text-gray-700 text-sm">Trends en voorspellingen</p>
                </div>
              </div>
            </div>
            <p className="text-center text-gray-700 mt-8 text-lg font-semibold">
              Zo stuur je niet op gevoel, maar op data.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-gradient-to-r from-yopex-blue to-yopex-blue-light">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Fulfilment als onderdeel van volledige ontzorging</h2>
          <p className="text-lg text-white leading-relaxed mb-6">
            Fulfilment bij YOPEX staat niet los van warehouse, transport en klantenservice. Alles is geïntegreerd in één keten. Daardoor kunnen wij sneller schakelen, proactief meedenken én operationele problemen direct oplossen.
          </p>
          <div className="bg-gradient-to-r from-yopex-green to-yopex-green-dark text-white p-8 rounded-xl inline-block">
            <p className="text-xl font-bold mb-2">
              Jij focust je op verkoop, marketing en groei.
            </p>
            <p className="text-2xl font-bold">
              Wij doen de rest.
            </p>
          </div>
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
