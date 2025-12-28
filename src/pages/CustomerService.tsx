import { useNavigate } from 'react-router-dom';
import { ArrowLeft, MessageCircle, Clock, Shield, CheckCircle2, TrendingUp, BarChart3, Users, Zap, Phone } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export default function CustomerService() {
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
          <h1 className="text-white text-4xl font-bold">{t.services.customerService.title}</h1>
          <p className="text-white text-lg mt-4 max-w-3xl">
            Volledige ontzorging, van bestelling tot eindklant
          </p>
        </div>
      </section>

      <section className="py-16 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-4xl">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Goede logistiek stopt niet bij een snelle levering. De échte beleving van jouw merk wordt bepaald door hoe je met je klanten omgaat zodra zij vragen hebben. Precies daar maakt YOPEX het verschil. Wij nemen niet alleen je logistiek uit handen, maar ook een groot deel van je <strong>customer service</strong>. Zo houd jij als ondernemer de focus op groei, verkoop en merkontwikkeling – terwijl wij zorgen voor tevreden eindklanten.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Veel ondernemers onderschatten hoeveel tijd en energie klantenservice kost. Vragen over leveringen, retouren, beschadigingen, tracking, ontbrekende producten en adreswijzigingen nemen al snel het grootste deel van de dag in beslag. Uit ervaring blijkt dat <strong>meer dan 80% van alle klantvragen direct te maken heeft met logistiek</strong>. En juist dát is het domein waar YOPEX volledig in gespecialiseerd is.
            </p>
            <div className="bg-gradient-to-r from-yopex-green to-yopex-green-dark text-white p-6 rounded-xl shadow-md">
              <p className="text-lg font-semibold">
                Door logistiek en klantenservice te combineren onder één dak, ontstaat een unieke vorm van ontzorging die je nergens anders vindt.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="rounded-lg overflow-hidden shadow-md h-80">
              <img
                src="https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Customer service team"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Eén aanspreekpunt voor jouw klanten én jouw logistiek</h2>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Bij YOPEX wordt customer service geen los onderdeel, maar een <strong>geïntegreerd onderdeel van je operatie</strong>. Wij hebben direct inzicht in jouw voorraad, orders, verzendingen en retouren. Daardoor kunnen wij het grootste deel van de klantvragen zelfstandig en direct afhandelen — zonder tussenkomst van jou.
              </p>
              <div className="space-y-3">
                <div className="flex gap-3 items-start">
                  <CheckCircle2 className="w-5 h-5 text-yopex-green flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Geen eindeloze mails meer over waar een bestelling blijft</span>
                </div>
                <div className="flex gap-3 items-start">
                  <CheckCircle2 className="w-5 h-5 text-yopex-green flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Geen telefoontjes tussendoor over retouren of beschadigingen</span>
                </div>
                <div className="flex gap-3 items-start">
                  <CheckCircle2 className="w-5 h-5 text-yopex-green flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Geen stress over tracking, naleveringen of fouten in de order</span>
                </div>
              </div>
              <div className="mt-6 bg-white p-6 rounded-xl border-l-4 border-yopex-green shadow-md">
                <p className="text-gray-800 font-semibold text-sm">
                  Voor complexere vragen die inhoudelijk over jouw product of commerciële afspraken gaan, werken wij met een slim doorverwijssysteem. De klant wordt professioneel geholpen en jij ontvangt automatisch een overzichtelijk formulier waarmee je het op een moment dat jou uitkomt kunt afhandelen. Zo blijft jouw tijd beschermd.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Waarom customer service uitbesteden aan YOPEX?</h2>
          <p className="text-center text-gray-700 mb-8 max-w-3xl mx-auto">
            Customer service uitbesteden aan YOPEX betekent niet dat je 'afstand' doet van je klanten. Integendeel: je krijgt een professioneler, sneller en consistenter contactmoment terug, zonder dat je er zelf operationeel mee belast wordt.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-gray-50 p-6 rounded-lg">
              <Clock className="w-10 h-10 text-yopex-gold mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">Meer tijd voor groei</h3>
              <p className="text-gray-700 text-sm">Dagelijks uren over voor verkoop, marketing en strategie</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <Zap className="w-10 h-10 text-yopex-green mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">Sneller antwoord</h3>
              <p className="text-gray-700 text-sm">Klanten krijgen sneller en beter antwoord</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <BarChart3 className="w-10 h-10 text-yopex-green mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">Data-gedreven</h3>
              <p className="text-gray-700 text-sm">Vragen gekoppeld aan logistieke data, niet aannames</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <CheckCircle2 className="w-10 h-10 text-yopex-green mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">Hogere klanttevredenheid</h3>
              <p className="text-gray-700 text-sm">Minder fouten, minder frustratie</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <Users className="w-10 h-10 text-yopex-green mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">Geen extra personeel</h3>
              <p className="text-gray-700 text-sm">Geen personeel aannemen voor klantcontact</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <TrendingUp className="w-10 h-10 text-yopex-gold mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">Schaalbaarheid</h3>
              <p className="text-gray-700 text-sm">Geen piekdrukte bij acties of seizoenspieken</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <BarChart3 className="w-10 h-10 text-yopex-green mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">Volledige transparantie</h3>
              <p className="text-gray-700 text-sm">Via rapportages en KPI's</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <Clock className="w-10 h-10 text-yopex-green mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">Lagere kosten</h3>
              <p className="text-gray-700 text-sm">Lagere operationele kosten</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <CheckCircle2 className="w-10 h-10 text-yopex-green mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">Betere reviews</h3>
              <p className="text-gray-700 text-sm">Betere reviews en herhaalaankopen</p>
            </div>
          </div>
          <div className="mt-12 text-center">
            <div className="bg-gradient-to-r from-yopex-blue to-yopex-blue-light text-white p-6 rounded-xl inline-block shadow-md">
              <p className="text-xl font-bold">
                Customer service wordt bij YOPEX geen kostenpost, maar een verlengstuk van je groeistrategie.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Hoe werkt onze customer service in de praktijk?</h2>
          <p className="text-gray-700 mb-8 leading-relaxed max-w-3xl">
            Onze klantenservice is volledig geïntegreerd met onze logistieke systemen. Dat betekent dat onze medewerkers direct inzicht hebben in:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            <div className="flex gap-4 items-start bg-white p-4 rounded-lg shadow-sm">
              <BarChart3 className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-gray-800 mb-1">Voorraadstatus</h3>
                <p className="text-gray-700 text-sm">Realtime voorraadniveaus</p>
              </div>
            </div>
            <div className="flex gap-4 items-start bg-white p-4 rounded-lg shadow-sm">
              <MessageCircle className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-gray-800 mb-1">Orderinformatie</h3>
                <p className="text-gray-700 text-sm">Complete orderhistorie</p>
              </div>
            </div>
            <div className="flex gap-4 items-start bg-white p-4 rounded-lg shadow-sm">
              <Zap className="w-6 h-6 text-yopex-gold flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-gray-800 mb-1">Verzendingen en tracking</h3>
                <p className="text-gray-700 text-sm">Live verzendstatus</p>
              </div>
            </div>
            <div className="flex gap-4 items-start bg-white p-4 rounded-lg shadow-sm">
              <CheckCircle2 className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-gray-800 mb-1">Retouren en claims</h3>
                <p className="text-gray-700 text-sm">Retourverwerking en status</p>
              </div>
            </div>
            <div className="flex gap-4 items-start bg-white p-4 rounded-lg shadow-sm md:col-span-2 lg:col-span-1">
              <Shield className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-gray-800 mb-1">Verzendfouten of afwijkingen</h3>
                <p className="text-gray-700 text-sm">Directe probleemdetectie</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-md mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">80% zelfstandig opgelost</h3>
            <p className="text-gray-700 mb-6">
              Ongeveer 80% van alle vragen kunnen wij hierdoor zelfstandig oplossen. Denk aan:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex gap-3 items-center">
                <Phone className="w-5 h-5 text-yopex-green" />
                <span className="text-gray-700">"Waar is mijn bestelling?"</span>
              </div>
              <div className="flex gap-3 items-center">
                <Phone className="w-5 h-5 text-yopex-green" />
                <span className="text-gray-700">"Kan ik mijn adres nog wijzigen?"</span>
              </div>
              <div className="flex gap-3 items-center">
                <Phone className="w-5 h-5 text-yopex-green" />
                <span className="text-gray-700">"Mijn pakket is beschadigd aangekomen."</span>
              </div>
              <div className="flex gap-3 items-center">
                <Phone className="w-5 h-5 text-yopex-green" />
                <span className="text-gray-700">"Hoe werkt retourneren?"</span>
              </div>
            </div>
          </div>

          <div className="bg-gray-100 p-8 rounded-xl border-l-4 border-yopex-green shadow-md">
            <h3 className="text-xl font-bold text-gray-900 mb-4">De overige 20%</h3>
            <p className="text-gray-700">
              Productinhoudelijke, commerciële of specifieke klantvragen worden netjes bij jou neergelegd via een beveiligd digitaal formulier. Jij bepaalt wanneer en hoe je deze afhandelt. <strong>Zo blijft de regie bij jou, zonder dat je dagelijkse operatie wordt verstoord.</strong>
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Veilig, AVG-proof en professioneel ingericht</h2>
              <p className="text-gray-700 mb-6 leading-relaxed">
                YOPEX werkt volledig volgens de geldende privacywetgeving (AVG). Wij gaan zorgvuldig om met klantgegevens, gebruiken beveiligde systemen en hanteren strikte toegangsrechten.
              </p>
              <div className="space-y-4 mb-6">
                <div className="flex gap-4 items-start">
                  <Shield className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-800 mb-1">AVG-compliant</h3>
                    <p className="text-gray-700 text-sm">Volledige naleving privacywetgeving</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <Shield className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-800 mb-1">Beveiligde systemen</h3>
                    <p className="text-gray-700 text-sm">Professionele VOIP- en ticketsystemen</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <Shield className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-800 mb-1">Strikte toegangsrechten</h3>
                    <p className="text-gray-700 text-sm">Gecontroleerde toegang tot klantgegevens</p>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="text-gray-800 font-semibold">
                  Jouw klanten ervaren onze service als een perfect verlengstuk van jouw merk — terwijl jij volledig wordt ontzorgd.
                </p>
              </div>
            </div>
            <div className="rounded-lg overflow-hidden shadow-md h-80">
              <img
                src="https://images.pexels.com/photos/5668858/pexels-photo-5668858.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Veiligheid en privacy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Klantenservice als strategisch onderdeel van groei</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-8">
            Voor startende bedrijven, scale-ups en groeimerken is het uitbesteden van klantenservice vaak een spannende stap. Toch is het juist één van de slimste keuzes die je kunt maken. Want elke minuut die jij niet bezig bent met operationele vragen, kun je investeren in:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto mb-8">
            <div className="flex gap-3 items-center justify-start">
              <TrendingUp className="w-6 h-6 text-yopex-gold flex-shrink-0" />
              <span className="text-gray-800 font-semibold">Nieuwe klanten</span>
            </div>
            <div className="flex gap-3 items-center justify-start">
              <TrendingUp className="w-6 h-6 text-yopex-gold flex-shrink-0" />
              <span className="text-gray-800 font-semibold">Marketing en branding</span>
            </div>
            <div className="flex gap-3 items-center justify-start">
              <TrendingUp className="w-6 h-6 text-yopex-gold flex-shrink-0" />
              <span className="text-gray-800 font-semibold">Inkoop en productontwikkeling</span>
            </div>
            <div className="flex gap-3 items-center justify-start">
              <TrendingUp className="w-6 h-6 text-yopex-gold flex-shrink-0" />
              <span className="text-gray-800 font-semibold">Strategische groei</span>
            </div>
          </div>
          <div className="bg-gradient-to-r from-yopex-green to-yopex-green-dark text-white p-8 rounded-xl inline-block shadow-md">
            <p className="text-2xl font-bold">
              YOPEX maakt die ruimte mogelijk.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-gradient-to-r from-yopex-blue to-yopex-blue-light">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Customer service en logistiek: één geïntegreerde oplossing</h2>
          <p className="text-lg text-white leading-relaxed mb-8">
            Waar andere partijen óf logistiek óf klantenservice aanbieden, combineert YOPEX beide tot één krachtig systeem. Geen ruis, geen schakels, geen vertraging. Alles onder één regie, met volledige transparantie voor jou als ondernemer.
          </p>
          <div className="bg-white text-gray-900 p-8 rounded-xl inline-block shadow-md border border-gray-100">
            <p className="text-xl font-bold mb-2">
              Dit is geen traditionele klantenservice.
            </p>
            <p className="text-2xl font-bold">
              Dit is operationele ontzorging op strategisch niveau.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 px-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <a href="/contact" className="inline-block bg-gradient-to-r from-yopex-blue to-yopex-blue-light hover:from-yopex-blue hover:to-yopex-blue-light text-white font-bold py-6 px-12 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-md hover:shadow-lg text-xl min-w-[250px] text-center">
              {t.services.contact}
            </a>
            <a href="/offerte-aanvragen" className="inline-block bg-gradient-to-r from-yopex-green to-yopex-green-dark hover:from-yopex-green-light hover:to-yopex-green-dark text-white font-bold py-6 px-12 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-md hover:shadow-lg text-xl min-w-[250px] text-center">
              {t.services.requestQuote}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
