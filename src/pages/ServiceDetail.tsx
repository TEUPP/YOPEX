import { useParams, useNavigate, Navigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import Warehousing from './Warehousing';
import Fulfilment from './Fulfilment';
import CustomerService from './CustomerService';
import SupplyChain from './SupplyChain';
import Luchtvracht from './Luchtvracht';
import Zeevracht from './Zeevracht';

export default function ServiceDetail() {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const { t } = useLanguage();

  const serviceNameMap: { [key: string]: string } = {
    'warehousing': 'Warehousing',
    'fulfilment': 'Fulfilment',
    'supply-chain': 'Supply Chain',
    'luchtvracht': 'Luchtvracht',
    'zeevracht': 'Zeevracht',
    'customer-service': 'Customer Service'
  };

  const serviceName = serviceId ? serviceNameMap[serviceId] : 'Service';

  if (serviceId === 'warehousing') {
    return <Warehousing />;
  }

  if (serviceId === 'fulfilment') {
    return <Fulfilment />;
  }

  if (serviceId === 'customer-service') {
    return <CustomerService />;
  }

  if (serviceId === 'supply-chain') {
    return <SupplyChain />;
  }

  if (serviceId === 'luchtvracht') {
    return <Luchtvracht />;
  }

  if (serviceId === 'zeevracht') {
    return <Zeevracht />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <section className="bg-gradient-to-r from-yopex-green to-yopex-green-dark py-8 px-8">
        <div className="max-w-7xl mx-auto">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-white hover:text-yopex-gold transition-colors mb-6"
          >
            <ArrowLeft className="w-5 h-5" />
            {t.services.backToHome}
          </button>
          <h1 className="text-white text-4xl font-bold">{serviceName}</h1>
        </div>
      </section>

      <section className="py-16 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-xl p-12 text-center shadow-md border border-gray-100">
            <p className="text-gray-600 text-lg">
              Pagina voor {serviceName} - {t.services.comingSoon}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 px-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <a href="/contact" className="inline-block bg-gradient-to-r from-yopex-blue to-slate-700 hover:from-yopex-blue hover:to-yopex-blue-light text-white font-bold py-6 px-12 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-md hover:shadow-lg text-xl min-w-[250px] text-center">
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
