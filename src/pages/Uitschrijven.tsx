import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { CheckCircle2, XCircle } from 'lucide-react';

export default function Uitschrijven() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [status, setStatus] = useState<'loading' | 'success' | 'already' | 'error'>('loading');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const token = searchParams.get('token');

    if (!token) {
      setStatus('error');
      setErrorMessage(t.unsubscribe.error);
      return;
    }

    const unsubscribe = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/unsubscribe`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
            },
            body: JSON.stringify({ token }),
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || t.unsubscribe.error);
        }

        if (data.alreadyUnsubscribed) {
          setStatus('already');
        } else {
          setStatus('success');
        }
      } catch (err) {
        setStatus('error');
        setErrorMessage(err instanceof Error ? err.message : t.unsubscribe.error);
      }
    };

    unsubscribe();
  }, [searchParams, t]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="max-w-2xl w-full">
        <div className="bg-white rounded-lg shadow-lg p-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">
            {t.unsubscribe.title}
          </h1>

          {status === 'loading' && (
            <div className="flex flex-col items-center space-y-4">
              <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-yopex-green"></div>
              <p className="text-gray-600 text-lg">{t.unsubscribe.processing}</p>
            </div>
          )}

          {status === 'success' && (
            <div className="flex flex-col items-center space-y-6">
              <CheckCircle2 className="w-20 h-20 text-yopex-green" />
              <p className="text-xl text-gray-700">{t.unsubscribe.success}</p>
              <button
                onClick={() => navigate('/')}
                className="mt-4 bg-gradient-to-r from-yopex-green to-yopex-green-dark hover:from-yopex-green-light hover:to-yopex-green-dark text-white font-semibold py-3 px-8 rounded-xl transition-all duration-300 transform hover:scale-105"
              >
                {t.unsubscribe.goHome}
              </button>
            </div>
          )}

          {status === 'already' && (
            <div className="flex flex-col items-center space-y-6">
              <CheckCircle2 className="w-20 h-20 text-gray-400" />
              <p className="text-xl text-gray-700">{t.unsubscribe.alreadyUnsubscribed}</p>
              <p className="text-gray-600">{t.unsubscribe.resubscribe}</p>
              <button
                onClick={() => navigate('/')}
                className="mt-4 bg-gradient-to-r from-yopex-green to-yopex-green-dark hover:from-yopex-green-light hover:to-yopex-green-dark text-white font-semibold py-3 px-8 rounded-xl transition-all duration-300 transform hover:scale-105"
              >
                {t.unsubscribe.goHome}
              </button>
            </div>
          )}

          {status === 'error' && (
            <div className="flex flex-col items-center space-y-6">
              <XCircle className="w-20 h-20 text-red-500" />
              <p className="text-xl text-gray-700">{errorMessage}</p>
              <button
                onClick={() => navigate('/')}
                className="mt-4 bg-gradient-to-r from-yopex-blue to-slate-700 hover:from-yopex-blue hover:to-yopex-blue-light text-white font-semibold py-3 px-8 rounded-xl transition-all duration-300 transform hover:scale-105"
              >
                {t.unsubscribe.goHome}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
