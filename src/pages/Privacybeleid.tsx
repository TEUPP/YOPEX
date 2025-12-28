import { useLanguage } from '../i18n/LanguageContext';

export default function Privacybeleid() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">
            {t.privacy.title}
          </h1>

          <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
            <p className="text-sm text-gray-500 mb-6">
              {t.privacy.lastUpdated}: 23 december 2024
            </p>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                {t.privacy.section1.title}
              </h2>
              <p className="mb-4">{t.privacy.section1.intro}</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>{t.privacy.section1.company}:</strong> YOPEX (in oprichting)</li>
                <li><strong>{t.privacy.section1.website}:</strong> www.yopex.eu</li>
                <li><strong>{t.privacy.section1.email}:</strong> info@yopex.eu</li>
                <li><strong>{t.privacy.section1.contact}:</strong> Danny Laban</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                {t.privacy.section2.title}
              </h2>
              <p className="mb-4">{t.privacy.section2.intro}</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>{t.privacy.section2.firstName}:</strong> {t.privacy.section2.firstNameDesc}</li>
                <li><strong>{t.privacy.section2.email}:</strong> {t.privacy.section2.emailDesc}</li>
                <li><strong>{t.privacy.section2.ipAddress}:</strong> {t.privacy.section2.ipAddressDesc}</li>
                <li><strong>{t.privacy.section2.timestamp}:</strong> {t.privacy.section2.timestampDesc}</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                {t.privacy.section3.title}
              </h2>
              <p className="mb-4">{t.privacy.section3.purpose}</p>
              <p>{t.privacy.section3.legal}</p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                {t.privacy.section4.title}
              </h2>
              <p>{t.privacy.section4.content}</p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                {t.privacy.section5.title}
              </h2>
              <p className="mb-4">{t.privacy.section5.intro}</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>{t.privacy.section5.right1}:</strong> {t.privacy.section5.right1Desc}</li>
                <li><strong>{t.privacy.section5.right2}:</strong> {t.privacy.section5.right2Desc}</li>
                <li><strong>{t.privacy.section5.right3}:</strong> {t.privacy.section5.right3Desc}</li>
                <li><strong>{t.privacy.section5.right4}:</strong> {t.privacy.section5.right4Desc}</li>
                <li><strong>{t.privacy.section5.right5}:</strong> {t.privacy.section5.right5Desc}</li>
              </ul>
              <p className="mt-4">{t.privacy.section5.contact}</p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                {t.privacy.section6.title}
              </h2>
              <p className="mb-4">{t.privacy.section6.content}</p>
              <p>{t.privacy.section6.complaint}</p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                {t.privacy.section7.title}
              </h2>
              <p>{t.privacy.section7.content}</p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                {t.privacy.section8.title}
              </h2>
              <p>{t.privacy.section8.content}</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
