import { useNavigate } from 'react-router-dom';
import { ArrowLeft, TrendingUp, BarChart3, Package, ShoppingCart, Target, Zap, CheckCircle2, Clock, Users, Eye, AlertTriangle } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export default function SupplyChain() {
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
          <h1 className="text-white text-4xl font-bold">{t.services.supplyChain.title}</h1>
          <p className="text-white text-lg mt-4 max-w-3xl">
            Supply Chain Management dat met je meegroeit
          </p>
        </div>
      </section>

      <section className="py-16 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Van inzicht naar grip, van grip naar groei.</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Bij YOPEX stopt onze dienstverlening niet bij opslag, transport of fulfilment. Wij kijken verder. Wij kijken naar het totaalplaatje van jouw supply chain. Want pas als <strong>inkoop, voorraad, logistiek, transport en klantverwachting</strong> perfect op elkaar zijn afgestemd, ontstaat er rust, schaalbaarheid en winstgevendheid.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Voor startende bedrijven en snelgroeiende merken is supply chain vaak een blinde vlek. Leverancier A, magazijn B, vervoerder C, Excel-overzicht D. Alles werkt… tot het ineens niet meer werkt. <strong>YOPEX brengt structuur, overzicht en regie</strong> in jouw volledige supply chain.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="rounded-xl overflow-hidden shadow-md h-80">
              <img
                src="https://images.pexels.com/photos/7688465/pexels-photo-7688465.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Data analyse en dashboards"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Van onderbuikgevoel naar data-gedreven beslissingen</h2>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Veel ondernemers sturen hun voorraad op gevoel. Bestellen als "het bijna op is", of juist te veel inkopen uit angst om mis te grijpen. Dat kost geld, ruimte en energie.
              </p>
              <p className="text-gray-700 mb-6 font-semibold">Met YOPEX stuur je op basis van:</p>
              <div className="space-y-3 mb-6">
                <div className="flex gap-3 items-center">
                  <BarChart3 className="w-5 h-5 text-yopex-green flex-shrink-0" />
                  <span className="text-gray-800">Realtime verkoopdata</span>
                </div>
                <div className="flex gap-3 items-center">
                  <Package className="w-5 h-5 text-yopex-green flex-shrink-0" />
                  <span className="text-gray-800">Voorraadniveaus per product en per locatie</span>
                </div>
                <div className="flex gap-3 items-center">
                  <TrendingUp className="w-5 h-5 text-yopex-green flex-shrink-0" />
                  <span className="text-gray-800">Verwachte vraag en seizoensinvloeden</span>
                </div>
                <div className="flex gap-3 items-center">
                  <Clock className="w-5 h-5 text-yopex-green flex-shrink-0" />
                  <span className="text-gray-800">Levertijden van leveranciers</span>
                </div>
                <div className="flex gap-3 items-center">
                  <CheckCircle2 className="w-5 h-5 text-yopex-green flex-shrink-0" />
                  <span className="text-gray-800">Retourstromen en omloopsnelheid</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Wij helpen je met:</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="flex gap-4 items-start bg-gray-50 p-6 rounded-xl">
              <Target className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-gray-800 mb-2">Bepalen van optimale bestelpunten</h3>
                <p className="text-gray-700 text-sm">Weet precies wanneer je moet bijbestellen</p>
              </div>
            </div>
            <div className="flex gap-4 items-start bg-gray-50 p-6 rounded-xl">
              <AlertTriangle className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-gray-800 mb-2">Voorkomen van stockouts én overstock</h3>
                <p className="text-gray-700 text-sm">Nooit meer te weinig of te veel voorraad</p>
              </div>
            </div>
            <div className="flex gap-4 items-start bg-gray-50 p-6 rounded-xl">
              <ShoppingCart className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-gray-800 mb-2">Slimmer inkopen tegen lagere kosten</h3>
                <p className="text-gray-700 text-sm">Optimale inkoopvolumes en timing</p>
              </div>
            </div>
            <div className="flex gap-4 items-start bg-gray-50 p-6 rounded-xl">
              <TrendingUp className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-gray-800 mb-2">Betere cashflow door lagere voorraadwaarde</h3>
                <p className="text-gray-700 text-sm">Minder kapitaal vast in voorraad</p>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-r from-yopex-blue to-yopex-blue-light text-white p-8 rounded-xl max-w-3xl mx-auto text-center">
            <p className="text-xl font-bold">
              Zo maak jij keuzes op basis van feiten, niet op stress.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Supply chain als verlengstuk van je groeistrategie</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-8 max-w-3xl">
            Jouw logistiek moet jouw groei ondersteunen, niet afremmen. Daarom koppelen wij supply chain-management direct aan jouw commerciële doelstellingen:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <TrendingUp className="w-10 h-10 text-yopex-green mb-4" />
              <h3 className="font-bold text-gray-900 mb-2">Groei in meerdere verkoopkanalen</h3>
              <p className="text-gray-700 text-sm">Van webshop tot marketplace</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <Target className="w-10 h-10 text-yopex-green mb-4" />
              <h3 className="font-bold text-gray-900 mb-2">Internationale verzending</h3>
              <p className="text-gray-700 text-sm">Wereldwijd klanten bereiken</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <Zap className="w-10 h-10 text-yopex-green mb-4" />
              <h3 className="font-bold text-gray-900 mb-2">Snellere levertijden</h3>
              <p className="text-gray-700 text-sm">Klantverwachtingen overtreffen</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <CheckCircle2 className="w-10 h-10 text-yopex-green mb-4" />
              <h3 className="font-bold text-gray-900 mb-2">Lagere retourpercentages</h3>
              <p className="text-gray-700 text-sm">Betere voorraadkwaliteit</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <Users className="w-10 h-10 text-yopex-green mb-4" />
              <h3 className="font-bold text-gray-900 mb-2">Hogere klanttevredenheid</h3>
              <p className="text-gray-700 text-sm">Betere leverervaring</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <BarChart3 className="w-10 h-10 text-yopex-green mb-4" />
              <h3 className="font-bold text-gray-900 mb-2">Strategisch voordeel</h3>
              <p className="text-gray-700 text-sm">Geen kostenpost meer</p>
            </div>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-md">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Wij denken actief met je mee over:</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex gap-3 items-start">
                <CheckCircle2 className="w-5 h-5 text-yopex-green flex-shrink-0 mt-1" />
                <span className="text-gray-700">De juiste voorraad op de juiste plek</span>
              </div>
              <div className="flex gap-3 items-start">
                <CheckCircle2 className="w-5 h-5 text-yopex-green flex-shrink-0 mt-1" />
                <span className="text-gray-700">Schaalbaarheid bij marketingpieken</span>
              </div>
              <div className="flex gap-3 items-start">
                <CheckCircle2 className="w-5 h-5 text-yopex-green flex-shrink-0 mt-1" />
                <span className="text-gray-700">De beste combinatie van vervoerders</span>
              </div>
              <div className="flex gap-3 items-start">
                <CheckCircle2 className="w-5 h-5 text-yopex-green flex-shrink-0 mt-1" />
                <span className="text-gray-700">Slimme bundeling en verpakkingskeuzes</span>
              </div>
              <div className="flex gap-3 items-start md:col-span-2">
                <CheckCircle2 className="w-5 h-5 text-yopex-green flex-shrink-0 mt-1" />
                <span className="text-gray-700">Kostenstructuur per order en per klant</span>
              </div>
            </div>
            <div className="mt-6 bg-gradient-to-r from-yopex-green to-yopex-green-dark text-white p-6 rounded-xl">
              <p className="text-lg font-bold">
                Supply chain wordt zo geen kostenpost, maar een strategisch voordeel.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Volledige transparantie via dashboards & rapportages</h2>
          <p className="text-gray-700 mb-8 leading-relaxed max-w-3xl">
            Eén van de sterke pijlers van YOPEX is transparantie. Via duidelijke online dashboards heb je altijd inzicht in onder andere:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <div className="flex gap-4 items-start bg-gray-50 p-4 rounded-xl">
              <Package className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-gray-800 mb-1">Voorraadniveau per product</h3>
                <p className="text-gray-700 text-sm">Realtime stock levels</p>
              </div>
            </div>
            <div className="flex gap-4 items-start bg-gray-50 p-4 rounded-xl">
              <TrendingUp className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-gray-800 mb-1">Omloopsnelheid</h3>
                <p className="text-gray-700 text-sm">Hoe snel verkopen producten</p>
              </div>
            </div>
            <div className="flex gap-4 items-start bg-gray-50 p-4 rounded-xl">
              <AlertTriangle className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-gray-800 mb-1">Verwachte tekorten</h3>
                <p className="text-gray-700 text-sm">Proactieve waarschuwingen</p>
              </div>
            </div>
            <div className="flex gap-4 items-start bg-gray-50 p-4 rounded-xl">
              <BarChart3 className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-gray-800 mb-1">Retourpercentages</h3>
                <p className="text-gray-700 text-sm">Inzicht in retouren</p>
              </div>
            </div>
            <div className="flex gap-4 items-start bg-gray-50 p-4 rounded-xl">
              <Clock className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-gray-800 mb-1">Orderdoorlooptijden</h3>
                <p className="text-gray-700 text-sm">Van order tot levering</p>
              </div>
            </div>
            <div className="flex gap-4 items-start bg-gray-50 p-4 rounded-xl">
              <BarChart3 className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-gray-800 mb-1">Logistieke kosten per order</h3>
                <p className="text-gray-700 text-sm">Volledige kostentransparantie</p>
              </div>
            </div>
          </div>
          <div className="bg-gray-100 p-8 rounded-xl border-l-4 border-yopex-green max-w-3xl mx-auto">
            <p className="text-gray-800 leading-relaxed">
              Je hoeft geen specialist te zijn om deze data te begrijpen. <strong>Wij vertalen cijfers naar duidelijke inzichten en concrete adviezen.</strong> Zo weet je niet alleen wat er gebeurt, maar vooral wat je ermee kunt doen.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Proactief advies, geen achteraf uitleg</h2>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Traditionele dienstverleners rapporteren wat er is gebeurd. <strong>YOPEX kijkt vooruit.</strong>
              </p>
              <p className="text-gray-700 mb-6 font-semibold">Wij signaleren onder andere:</p>
              <div className="space-y-4 mb-6">
                <div className="flex gap-4 items-start bg-white p-4 rounded-xl">
                  <AlertTriangle className="w-5 h-5 text-yopex-green flex-shrink-0 mt-1" />
                  <span className="text-gray-800">Dreigende voorraadtekorten</span>
                </div>
                <div className="flex gap-4 items-start bg-white p-4 rounded-xl">
                  <AlertTriangle className="w-5 h-5 text-yopex-green flex-shrink-0 mt-1" />
                  <span className="text-gray-800">Te hoge retourpercentages</span>
                </div>
                <div className="flex gap-4 items-start bg-white p-4 rounded-xl">
                  <AlertTriangle className="w-5 h-5 text-yopex-green flex-shrink-0 mt-1" />
                  <span className="text-gray-800">Stijgende verzendkosten</span>
                </div>
                <div className="flex gap-4 items-start bg-white p-4 rounded-xl">
                  <AlertTriangle className="w-5 h-5 text-yopex-green flex-shrink-0 mt-1" />
                  <span className="text-gray-800">Inefficiënte pick- of verpakkingsprocessen</span>
                </div>
                <div className="flex gap-4 items-start bg-white p-4 rounded-xl">
                  <AlertTriangle className="w-5 h-5 text-yopex-green flex-shrink-0 mt-1" />
                  <span className="text-gray-800">Onrendabele SKU's</span>
                </div>
              </div>
              <div className="bg-gradient-to-r from-yopex-blue to-yopex-blue-light text-white p-6 rounded-xl">
                <p className="font-semibold">
                  En komen direct met verbetervoorstellen. Je hoeft ons niet te vragen om mee te denken — dat is standaard onderdeel van onze dienstverlening.
                </p>
              </div>
            </div>
            <div className="rounded-xl overflow-hidden shadow-md h-80">
              <img
                src="https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Proactief supply chain management"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Voor wie is Supply Chain-management van YOPEX bedoeld?</h2>
          <p className="text-center text-gray-700 mb-8 max-w-3xl mx-auto">
            Onze supply chain-dienstverlening is ideaal voor:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto mb-8">
            <div className="flex gap-3 items-center bg-gray-50 p-6 rounded-xl">
              <Zap className="w-6 h-6 text-yopex-green flex-shrink-0" />
              <span className="text-gray-800 font-semibold">Startende e-commerce bedrijven</span>
            </div>
            <div className="flex gap-3 items-center bg-gray-50 p-6 rounded-xl">
              <TrendingUp className="w-6 h-6 text-yopex-green flex-shrink-0" />
              <span className="text-gray-800 font-semibold">Snelgroeiende merken</span>
            </div>
            <div className="flex gap-3 items-center bg-gray-50 p-6 rounded-xl">
              <BarChart3 className="w-6 h-6 text-yopex-green flex-shrink-0" />
              <span className="text-gray-800 font-semibold">Webshops met seizoenspieken</span>
            </div>
            <div className="flex gap-3 items-center bg-gray-50 p-6 rounded-xl">
              <Target className="w-6 h-6 text-yopex-green flex-shrink-0" />
              <span className="text-gray-800 font-semibold">Internationaal verzenden</span>
            </div>
            <div className="flex gap-3 items-center bg-gray-50 p-6 rounded-xl md:col-span-2 lg:col-span-2">
              <Eye className="w-6 h-6 text-yopex-green flex-shrink-0" />
              <span className="text-gray-800 font-semibold">Ondernemers die grip willen zonder micromanagement</span>
            </div>
          </div>
          <div className="bg-gradient-to-r from-yopex-green to-yopex-green-dark text-white p-8 rounded-xl max-w-3xl mx-auto text-center">
            <p className="text-xl font-bold">
              Of je nu 50 orders per maand verstuurt of 50.000: wij zorgen dat je supply chain schaalbaar blijft.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Volledig geïntegreerd met logistiek, fulfilment en customer service</h2>
          <p className="text-center text-gray-700 mb-8 max-w-3xl mx-auto text-lg">
            Het grootste verschil met traditionele adviespartijen?<br />
            <strong>Wij denken niet alleen mee, wij voeren ook uit.</strong>
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="bg-white p-8 rounded-xl shadow-md text-center hover:shadow-lg transition-shadow">
              <Package className="w-12 h-12 text-yopex-green mx-auto mb-4" />
              <h3 className="text-lg font-bold text-gray-900">Ons warehouse</h3>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md text-center hover:shadow-lg transition-shadow">
              <CheckCircle2 className="w-12 h-12 text-yopex-green mx-auto mb-4" />
              <h3 className="text-lg font-bold text-gray-900">Ons fulfilmentproces</h3>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md text-center hover:shadow-lg transition-shadow">
              <Zap className="w-12 h-12 text-yopex-green mx-auto mb-4" />
              <h3 className="text-lg font-bold text-gray-900">Ons transportmanagement</h3>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md text-center hover:shadow-lg transition-shadow">
              <Users className="w-12 h-12 text-yopex-green mx-auto mb-4" />
              <h3 className="text-lg font-bold text-gray-900">Onze customer service</h3>
            </div>
          </div>
          <div className="bg-gradient-to-r from-yopex-blue to-yopex-blue-light text-white p-8 rounded-xl max-w-3xl mx-auto text-center">
            <p className="text-xl font-bold">
              Geen losse schakels, geen ruis, geen overdrachtsfouten. Eén team, één verantwoordelijkheid.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Supply Chain als service – flexibel en schaalbaar</h2>
          <p className="text-center text-gray-700 mb-8 max-w-3xl mx-auto">
            Je kunt bij YOPEX kiezen voor verschillende vormen van supply chain-ondersteuning:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-8">
            <div className="bg-gray-50 p-6 rounded-xl border-l-4 border-yopex-green">
              <h3 className="font-bold text-gray-900 mb-2">Maandabonnement met vaste support</h3>
              <p className="text-gray-700 text-sm">Continue begeleiding en optimalisatie</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl border-l-4 border-yopex-green">
              <h3 className="font-bold text-gray-900 mb-2">Projectmatig advies</h3>
              <p className="text-gray-700 text-sm">Bij groei of herinrichting</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl border-l-4 border-yopex-green">
              <h3 className="font-bold text-gray-900 mb-2">Analyse bij problemen</h3>
              <p className="text-gray-700 text-sm">In voorraad of leveringen</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl border-l-4 border-yopex-green">
              <h3 className="font-bold text-gray-900 mb-2">Volledig geïntegreerd</h3>
              <p className="text-gray-700 text-sm">In jouw logistieke dienstverlening</p>
            </div>
          </div>
          <p className="text-center text-gray-700 text-lg font-semibold max-w-2xl mx-auto">
            Je betaalt alleen voor wat je nodig hebt, en groeit flexibel met ons mee.
          </p>
        </div>
      </section>

      <section className="py-16 px-8 bg-gradient-to-r from-yopex-blue to-yopex-blue-light">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Eén partner voor inzicht, uitvoering en groei</h2>
          <p className="text-lg text-white leading-relaxed mb-8">
            Met YOPEX haal je geen consultant binnen aan de zijlijn, maar een operationele partner die jouw supply chain dagelijks optimaliseert.
          </p>
          <div className="bg-white text-gray-900 p-8 rounded-xl">
            <p className="text-xl font-bold mb-4">Wil jij:</p>
            <div className="space-y-3 mb-6 text-left max-w-2xl mx-auto">
              <div className="flex gap-3 items-center">
                <CheckCircle2 className="w-6 h-6 text-yopex-green flex-shrink-0" />
                <span className="text-lg">Minder stress over voorraad?</span>
              </div>
              <div className="flex gap-3 items-center">
                <CheckCircle2 className="w-6 h-6 text-yopex-green flex-shrink-0" />
                <span className="text-lg">Meer grip op je logistieke kosten?</span>
              </div>
              <div className="flex gap-3 items-center">
                <CheckCircle2 className="w-6 h-6 text-yopex-green flex-shrink-0" />
                <span className="text-lg">Betere beschikbaarheid van je producten?</span>
              </div>
              <div className="flex gap-3 items-center">
                <CheckCircle2 className="w-6 h-6 text-yopex-green flex-shrink-0" />
                <span className="text-lg">Klaar zijn voor schaalbare groei?</span>
              </div>
            </div>
            <div className="bg-gradient-to-r from-yopex-green to-yopex-green-dark text-white p-6 rounded-xl inline-block">
              <p className="text-2xl font-bold">
                Dan is YOPEX jouw supply chain-partner.
              </p>
            </div>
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
