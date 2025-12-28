import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Package, BarChart3, Shield, Clock, CheckCircle2, Eye, TrendingUp, Database } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export default function Warehousing() {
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
          <h1 className="text-white text-4xl font-bold">{t.services.warehousing.title}</h1>
          <p className="text-white text-lg mt-4 max-w-3xl">
            Slim, flexibel en volledig onder controle
          </p>
        </div>
      </section>

      <section className="py-16 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-4xl">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Een goed georganiseerd warehouse is de stille motor achter ieder succesvol merk. Bij YOPEX draait het niet alleen om opslag, maar om <strong>slimme voorraadbeheersing, flexibiliteit en schaalbaarheid</strong>. Ons warehouse is ingericht om startende ondernemers, groeiende merken en scale-ups volledig te ondersteunen in hun logistieke groei — zonder vaste beperkingen.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Wij bieden geen standaard opslag, maar een <strong>dynamisch warehouse dat meebeweegt met jouw business</strong>. Of je nu net begint met enkele pallets of snel door groeit naar honderden zendingen per dag: jouw voorraad is bij YOPEX altijd veilig, inzichtelijk en direct inzetbaar.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Flexibele opslag voor ieder groeistadium</h2>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Ons warehouse is modulair ingericht met verschillende opslagmogelijkheden die perfect aansluiten bij jouw behoeften:
              </p>
              <div className="space-y-4">
                <div className="flex gap-4 items-start">
                  <Package className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-800 mb-1">Palletopslag</h3>
                    <p className="text-gray-700">Voor bulk en voorraad</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <Database className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-800 mb-1">Shelf-opslag</h3>
                    <p className="text-gray-700">Voor kleinere producten en picklocaties</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <TrendingUp className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-800 mb-1">Tijdelijke piekopslag</h3>
                    <p className="text-gray-700">Voor seizoensdrukte of acties</p>
                  </div>
                </div>
              </div>
              <div className="mt-8 bg-white p-6 rounded-xl border-l-4 border-yopex-green">
                <p className="text-gray-800 font-semibold">
                  Je betaalt alleen voor de ruimte die je daadwerkelijk gebruikt. Geen langdurige contracten, geen vaste minimumafnames, geen onnodige kosten. Zo blijft jouw voorraadbeheer net zo flexibel als je onderneming zelf.
                </p>
              </div>
            </div>
            <div className="rounded-xl overflow-hidden shadow-lg">
              <img
                src="https://images.pexels.com/photos/4483610/pexels-photo-4483610.jpeg?auto=compress&cs=tinysrgb&w=1600"
                alt="Modern warehouse met palletopslag"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 rounded-xl overflow-hidden shadow-lg max-w-md mx-auto">
              <img
                src="https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="WMS dashboard op bureau"
                className="w-full object-cover"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Realtime voorraadbeheer & volledige transparantie</h2>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Met ons WMS-systeem heb je 24/7 realtime inzicht in:
              </p>
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-yopex-green" />
                  <span className="text-gray-700">Actuele voorraadniveaus</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-yopex-green" />
                  <span className="text-gray-700">Inkomende en uitgaande goederen</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-yopex-green" />
                  <span className="text-gray-700">Reserveringen en backorders</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-yopex-green" />
                  <span className="text-gray-700">Voorraadrotatie en omloopsnelheid</span>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed">
                Via een online klantportaal en Power BI dashboards zie je precies wat er in jouw magazijn gebeurt. Geen Excel-lijsten, geen vertraging, geen verrassingen — maar <strong>volledige grip op jouw voorraad</strong>.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Veiligheid & betrouwbaarheid</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <Eye className="w-12 h-12 text-yopex-green mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Camerabewaking</h3>
              <p className="text-gray-700">
                Op alle deuren en losdocks voor maximale beveiliging van uw voorraad.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <Shield className="w-12 h-12 text-yopex-green mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Alarmcentrale</h3>
              <p className="text-gray-700">
                Voor inbraak en brand, 24/7 aangesloten voor snelle respons.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <CheckCircle2 className="w-12 h-12 text-yopex-green mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Gecontroleerde toegang</h3>
              <p className="text-gray-700">
                Alleen geautoriseerd personeel heeft toegang tot het warehouse.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <Package className="w-12 h-12 text-yopex-green mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Brandpreventie</h3>
              <p className="text-gray-700">
                Volgens de nieuwste richtlijnen en normen voor logistieke opslag.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <Shield className="w-12 h-12 text-yopex-green mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Verzekerde opslag</h3>
              <p className="text-gray-700">
                Alle opgeslagen goederen zijn volledig verzekerd tegen schade en verlies.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <BarChart3 className="w-12 h-12 text-yopex-green mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Professioneel beheerd</h3>
              <p className="text-gray-700">
                Door ervaren logistieke professionals met oog voor detail.
              </p>
            </div>
          </div>
          <p className="text-center text-gray-700 text-lg max-w-3xl mx-auto">
            Jouw voorraad ligt bij YOPEX niet alleen efficiënt opgeslagen, maar ook <strong>veilig en professioneel beheerd</strong>.
          </p>
        </div>
      </section>

      <section className="py-16 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Inbound, controle & voorraadoptimalisatie</h2>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Wij verzorgen niet alleen de opslag, maar ook:
              </p>
              <div className="space-y-4">
                <div className="flex gap-4 items-start bg-gray-50 p-4 rounded-xl">
                  <Clock className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-800 mb-1">Ontvangst en controle</h3>
                    <p className="text-gray-700">Van inkomende goederen met kwaliteitscheck</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start bg-gray-50 p-4 rounded-xl">
                  <CheckCircle2 className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-800 mb-1">Kwaliteitscontrole en telling</h3>
                    <p className="text-gray-700">Nauwkeurige controle bij elke ontvangst</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start bg-gray-50 p-4 rounded-xl">
                  <Database className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-800 mb-1">Correcte inslag op locaties</h3>
                    <p className="text-gray-700">Optimale pickroutes en efficiënte opslag</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start bg-gray-50 p-4 rounded-xl">
                  <BarChart3 className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-800 mb-1">Voorraadcorrecties en inventarisaties</h3>
                    <p className="text-gray-700">Continue monitoring en rapportage</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start bg-gray-50 p-4 rounded-xl">
                  <TrendingUp className="w-6 h-6 text-yopex-green flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-800 mb-1">Voorraadoptimalisatie</h3>
                    <p className="text-gray-700">Ondersteuning bij herbevoorrading en planning</p>
                  </div>
                </div>
              </div>
              <p className="mt-6 text-gray-700 leading-relaxed">
                Samen kijken we actief mee hoe jouw voorraad slimmer georganiseerd kan worden om <strong>kosten te verlagen en leverbetrouwbaarheid te verhogen</strong>.
              </p>
            </div>
            <div className="rounded-xl overflow-hidden shadow-lg">
              <img
                src="https://images.pexels.com/photos/4464482/pexels-photo-4464482.jpeg?auto=compress&cs=tinysrgb&w=1600"
                alt="Warehouse medewerker aan het werk"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Warehouse als strategisch onderdeel van jouw groei</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-8">
            Bij YOPEX is het warehouse geen opslagplaats, maar een <strong>strategisch hulpmiddel voor groei</strong>. Door slimme inrichting, datagedreven inzicht en proactief meedenken helpen wij jou sneller leveren, efficiënter werken en professioneler opschalen.
          </p>
          <div className="bg-gradient-to-r from-yopex-blue to-yopex-blue-light text-white p-8 rounded-xl inline-block">
            <p className="text-xl font-bold">
              Zo kun jij ondernemen — terwijl wij jouw voorraad verzorgen.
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
