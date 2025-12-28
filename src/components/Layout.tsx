import { ReactNode, useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Menu, User, ChevronDown } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import LanguageSelector from './LanguageSelector';
import { Logo } from './Logo';
import { supabase } from '../lib/supabase';

interface LayoutProps {
  children: ReactNode;
}

interface ContactInfo {
  address: {
    street: string;
    city: string;
  };
  phone: string;
  email: string;
}

export default function Layout({ children }: LayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [contactInfo, setContactInfo] = useState<ContactInfo>({
    address: {
      street: 'Straatnaam 123',
      city: '1234 AB Stad',
    },
    phone: '+31 (0)12 345 6789',
    email: 'info@logistiek.nl',
  });
  const navigate = useNavigate();
  const location = useLocation();
  const menuRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    loadContactInfo();

    const channel = supabase
      .channel('site_settings_changes')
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
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };

    if (menuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [menuOpen]);

  async function loadContactInfo() {
    try {
      const { data, error } = await supabase
        .from('site_settings')
        .select('setting_value')
        .eq('setting_key', 'contact_info')
        .maybeSingle();

      if (error) throw error;

      if (data) {
        setContactInfo(data.setting_value as ContactInfo);
      }
    } catch (error) {
      console.error('Error loading contact info:', error);
    }
  }

  const handleServiceClick = (service: string) => {
    navigate(`/service/${service.toLowerCase().replace(/\s+/g, '-')}`);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <header className="bg-white h-24 flex items-center justify-between px-8 shadow-sm relative">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          aria-label="Menu"
        >
          <Menu className="w-6 h-6 text-gray-800" />
        </button>

        <div className="absolute left-1/2 transform -translate-x-1/2">
          <Logo size="large" variant="full" />
        </div>

        <div className="flex items-center gap-4">
          <LanguageSelector />
          <button
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Login"
          >
            <User className="w-6 h-6 text-gray-800" />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div ref={menuRef} className="absolute top-24 left-0 bg-white shadow-lg border-t border-gray-200 w-64 z-50">
          <nav className="py-4">
            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              className="block px-6 py-3 hover:bg-gray-100 transition-colors text-gray-800"
            >
              {t.nav.home}
            </Link>
            <Link
              to="/over-ons"
              onClick={() => setMenuOpen(false)}
              className="block px-6 py-3 hover:bg-gray-100 transition-colors text-gray-800"
            >
              {t.nav.aboutUs}
            </Link>
            <Link
              to="/waarom-yopex"
              onClick={() => setMenuOpen(false)}
              className="block px-6 py-3 hover:bg-gray-100 transition-colors text-gray-800"
            >
              {t.nav.whyYOPEX}
            </Link>
            <Link
              to="/hoe-werken-wij"
              onClick={() => setMenuOpen(false)}
              className="block px-6 py-3 hover:bg-gray-100 transition-colors text-gray-800"
            >
              {t.nav.howWeWork}
            </Link>
            <Link
              to="/vacatures"
              onClick={() => setMenuOpen(false)}
              className="block px-6 py-3 hover:bg-gray-100 transition-colors text-gray-800"
            >
              Werken bij YOPEX
            </Link>

            <div>
              <button
                onClick={() => setServicesOpen(!servicesOpen)}
                className="w-full text-left px-6 py-3 hover:bg-gray-100 transition-colors text-gray-800 font-medium flex items-center justify-between"
              >
                {t.nav.services}
                <ChevronDown className={`w-4 h-4 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
              </button>
              {servicesOpen && (
                <div className="bg-gray-50">
                  <button
                    onClick={() => {
                      navigate('/service/warehousing');
                      setMenuOpen(false);
                      setServicesOpen(false);
                    }}
                    className="block w-full text-left px-8 py-2 hover:bg-gray-100 transition-colors text-gray-700 text-sm"
                  >
                    {t.home.services.warehousing}
                  </button>
                  <button
                    onClick={() => {
                      navigate('/service/fulfilment');
                      setMenuOpen(false);
                      setServicesOpen(false);
                    }}
                    className="block w-full text-left px-8 py-2 hover:bg-gray-100 transition-colors text-gray-700 text-sm"
                  >
                    {t.home.services.fulfilment}
                  </button>
                  <button
                    onClick={() => {
                      navigate('/service/supply-chain');
                      setMenuOpen(false);
                      setServicesOpen(false);
                    }}
                    className="block w-full text-left px-8 py-2 hover:bg-gray-100 transition-colors text-gray-700 text-sm"
                  >
                    {t.home.services.supplyChain}
                  </button>
                  <button
                    onClick={() => {
                      navigate('/service/luchtvracht');
                      setMenuOpen(false);
                      setServicesOpen(false);
                    }}
                    className="block w-full text-left px-8 py-2 hover:bg-gray-100 transition-colors text-gray-700 text-sm"
                  >
                    {t.home.services.luchtvracht}
                  </button>
                  <button
                    onClick={() => {
                      navigate('/service/zeevracht');
                      setMenuOpen(false);
                      setServicesOpen(false);
                    }}
                    className="block w-full text-left px-8 py-2 hover:bg-gray-100 transition-colors text-gray-700 text-sm"
                  >
                    {t.home.services.zeevracht}
                  </button>
                  <button
                    onClick={() => {
                      navigate('/service/customer-service');
                      setMenuOpen(false);
                      setServicesOpen(false);
                    }}
                    className="block w-full text-left px-8 py-2 hover:bg-gray-100 transition-colors text-gray-700 text-sm"
                  >
                    {t.home.services.customerService}
                  </button>
                </div>
              )}
            </div>

            <Link
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className="block px-6 py-3 hover:bg-gray-100 transition-colors text-gray-800"
            >
              {t.nav.contact}
            </Link>
            <Link
              to="/offerte-aanvragen"
              onClick={() => setMenuOpen(false)}
              className="block px-6 py-3 hover:bg-gray-100 transition-colors text-gray-800"
            >
              {t.nav.requestQuote}
            </Link>
          </nav>
        </div>
      )}

      <main className="flex-1">
        {children}
      </main>

      <footer className="bg-gradient-to-br from-yopex-blue to-yopex-blue-light py-12 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-center mb-8">
            <Logo size="medium" variant="monochrome" className="text-white opacity-90" clickable={false} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-white">
            <div>
              <h3 className="font-bold text-xl mb-4 text-yopex-gold">{t.nav.contact}</h3>
              <p className="font-semibold mb-2 text-gray-300">Adres</p>
              <p className="mb-2 text-gray-400">{contactInfo.address.street}</p>
              <p className="mb-4 text-gray-400">{contactInfo.address.city}</p>
              <p className="font-semibold mb-2 text-gray-300">Telefoon</p>
              <p className="mb-2 text-gray-400">{contactInfo.phone}</p>
              <p className="font-semibold mb-2 text-gray-300">Email</p>
              <p className="text-gray-400">{contactInfo.email}</p>
            </div>
            <div>
              <h3 className="font-bold text-xl mb-4 text-yopex-gold">{t.nav.services}</h3>
              <ul className="space-y-2">
                <li>
                  <button onClick={() => handleServiceClick('Warehousing')} className="font-semibold hover:text-yopex-gold transition-colors cursor-pointer text-left text-gray-300">
                    {t.home.services.warehousing}
                  </button>
                </li>
                <li>
                  <button onClick={() => handleServiceClick('Fulfilment')} className="font-semibold hover:text-yopex-gold transition-colors cursor-pointer text-left text-gray-300">
                    {t.home.services.fulfilment}
                  </button>
                </li>
                <li>
                  <button onClick={() => handleServiceClick('Supply Chain')} className="font-semibold hover:text-yopex-gold transition-colors cursor-pointer text-left text-gray-300">
                    {t.home.services.supplyChain}
                  </button>
                </li>
                <li>
                  <button onClick={() => handleServiceClick('Luchtvracht')} className="font-semibold hover:text-yopex-gold transition-colors cursor-pointer text-left text-gray-300">
                    {t.home.services.luchtvracht}
                  </button>
                </li>
                <li>
                  <button onClick={() => handleServiceClick('Zeevracht')} className="font-semibold hover:text-yopex-gold transition-colors cursor-pointer text-left text-gray-300">
                    {t.home.services.zeevracht}
                  </button>
                </li>
                <li>
                  <button onClick={() => handleServiceClick('Customer Service')} className="font-semibold hover:text-yopex-gold transition-colors cursor-pointer text-left text-gray-300">
                    {t.home.services.customerService}
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-xl mb-4 text-yopex-gold">{t.nav.aboutUs}</h3>
              <p className="font-semibold leading-relaxed text-gray-300">
                Uw betrouwbare partner in logistieke oplossingen.
                Wij bieden hoogwaardige dienstverlening voor al uw transport- en opslagbehoeften.
              </p>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t-2 border-yopex-blue-light text-center">
            <p className="font-bold text-gray-400 mb-2">
              {t.footer.rights}
            </p>
            <Link
              to="/privacybeleid"
              className="text-gray-400 hover:text-yopex-gold transition-colors text-sm"
            >
              {t.footer.privacyPolicy}
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
