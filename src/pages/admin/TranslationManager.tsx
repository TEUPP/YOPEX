import AdminLayout from '../../components/admin/AdminLayout';
import { Languages, Sparkles } from 'lucide-react';

export default function TranslationManager() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Translation Manager</h1>
          <p className="text-slate-600 mt-2">Manage translations with AI assistance</p>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-200 rounded-xl p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <Sparkles className="w-8 h-8 text-blue-600" />
            <h3 className="text-2xl font-bold text-slate-900">AI-Powered Translations</h3>
          </div>
          <p className="text-slate-700 mb-6">
            Automatically generate high-quality translations using AI. Review and edit translations
            before publishing to ensure they match your brand voice and message.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h4 className="font-semibold text-slate-900 mb-2">Auto-translate</h4>
              <p className="text-sm text-slate-600">
                Instantly translate content from Dutch to English or vice versa using advanced AI models
              </p>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h4 className="font-semibold text-slate-900 mb-2">Context-aware</h4>
              <p className="text-sm text-slate-600">
                AI understands your business context to provide accurate, industry-specific translations
              </p>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h4 className="font-semibold text-slate-900 mb-2">Bulk operations</h4>
              <p className="text-sm text-slate-600">
                Translate multiple pages and sections at once to save time
              </p>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h4 className="font-semibold text-slate-900 mb-2">Review & edit</h4>
              <p className="text-sm text-slate-600">
                Review AI suggestions and make manual adjustments before publishing
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-12 text-center shadow-sm">
          <Languages className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-slate-900 mb-2">Translation Manager</h3>
          <p className="text-slate-600 mb-6">
            This tool will help you manage all website translations efficiently with AI assistance.
          </p>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-left max-w-2xl mx-auto">
            <h4 className="font-semibold text-blue-900 mb-2">Features to be implemented:</h4>
            <ul className="list-disc list-inside text-blue-800 space-y-1 text-sm">
              <li>View all translatable content in one place</li>
              <li>AI-powered automatic translation (Dutch ↔ English)</li>
              <li>Side-by-side comparison of translations</li>
              <li>Manual translation editing interface</li>
              <li>Translation status tracking (complete, missing, needs review)</li>
              <li>Bulk translate multiple items at once</li>
              <li>Translation memory for consistency</li>
              <li>Export/import translations</li>
            </ul>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
