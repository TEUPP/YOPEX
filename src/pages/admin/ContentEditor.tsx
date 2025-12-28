import { useState, useEffect } from 'react';
import AdminLayout from '../../components/admin/AdminLayout';
import { supabase, ContentPage, ContentSection } from '../../lib/supabase';
import { FileText, Save, Eye, EyeOff, Plus, Trash2, AlertCircle, Check } from 'lucide-react';

interface PageWithSections extends ContentPage {
  sections: ContentSection[];
}

export default function ContentEditor() {
  const [pages, setPages] = useState<PageWithSections[]>([]);
  const [selectedPage, setSelectedPage] = useState<PageWithSections | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [editMode, setEditMode] = useState<'page' | 'sections'>('page');

  useEffect(() => {
    loadPages();
  }, []);

  async function loadPages() {
    try {
      setLoading(true);
      const { data: pagesData, error: pagesError } = await supabase
        .from('content_pages')
        .select('*')
        .order('page_key');

      if (pagesError) throw pagesError;

      const pagesWithSections = await Promise.all(
        (pagesData || []).map(async (page) => {
          const { data: sectionsData, error: sectionsError } = await supabase
            .from('content_sections')
            .select('*')
            .eq('page_id', page.id)
            .order('section_order');

          if (sectionsError) throw sectionsError;

          return {
            ...page,
            sections: sectionsData || [],
          };
        })
      );

      setPages(pagesWithSections);
      if (pagesWithSections.length > 0 && !selectedPage) {
        setSelectedPage(pagesWithSections[0]);
      }
    } catch (error) {
      console.error('Error loading pages:', error);
      showMessage('error', 'Fout bij het laden van pagina\'s');
    } finally {
      setLoading(false);
    }
  }

  async function savePage() {
    if (!selectedPage) return;

    try {
      setSaving(true);

      const { error: pageError } = await supabase
        .from('content_pages')
        .update({
          title_nl: selectedPage.title_nl,
          title_en: selectedPage.title_en,
          meta_description_nl: selectedPage.meta_description_nl,
          meta_description_en: selectedPage.meta_description_en,
          published: selectedPage.published,
        })
        .eq('id', selectedPage.id);

      if (pageError) throw pageError;

      for (const section of selectedPage.sections) {
        const { error: sectionError } = await supabase
          .from('content_sections')
          .update({
            content_nl: section.content_nl,
            content_en: section.content_en,
            visible: section.visible,
            section_order: section.section_order,
          })
          .eq('id', section.id);

        if (sectionError) throw sectionError;
      }

      showMessage('success', 'Wijzigingen succesvol opgeslagen');
      loadPages();
    } catch (error) {
      console.error('Error saving page:', error);
      showMessage('error', 'Fout bij het opslaan van wijzigingen');
    } finally {
      setSaving(false);
    }
  }

  async function toggleSectionVisibility(sectionId: string) {
    if (!selectedPage) return;

    const updatedSections = selectedPage.sections.map((section) =>
      section.id === sectionId ? { ...section, visible: !section.visible } : section
    );

    setSelectedPage({ ...selectedPage, sections: updatedSections });
  }

  function updatePageField(field: keyof ContentPage, value: string | boolean) {
    if (!selectedPage) return;
    setSelectedPage({ ...selectedPage, [field]: value });
  }

  function updateSectionContent(sectionId: string, language: 'nl' | 'en', jsonString: string) {
    if (!selectedPage) return;

    try {
      const parsedContent = JSON.parse(jsonString);
      const updatedSections = selectedPage.sections.map((section) =>
        section.id === sectionId
          ? { ...section, [`content_${language}`]: parsedContent }
          : section
      );
      setSelectedPage({ ...selectedPage, sections: updatedSections });
    } catch (error) {
      console.error('Invalid JSON:', error);
    }
  }

  function showMessage(type: 'success' | 'error', text: string) {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 5000);
  }

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-600"></div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Content Editor</h1>
            <p className="text-slate-600 mt-2">Beheer website content en vertalingen</p>
          </div>
          <button
            onClick={savePage}
            disabled={saving || !selectedPage}
            className="flex items-center gap-2 bg-sky-600 hover:bg-sky-700 disabled:bg-slate-300 text-white px-6 py-3 rounded-lg transition-colors font-semibold"
          >
            <Save className="w-5 h-5" />
            {saving ? 'Opslaan...' : 'Wijzigingen opslaan'}
          </button>
        </div>

        {message && (
          <div
            className={`flex items-center gap-2 p-4 rounded-lg ${
              message.type === 'success'
                ? 'bg-green-50 border border-green-200 text-green-800'
                : 'bg-red-50 border border-red-200 text-red-800'
            }`}
          >
            {message.type === 'success' ? (
              <Check className="w-5 h-5" />
            ) : (
              <AlertCircle className="w-5 h-5" />
            )}
            <span className="font-medium">{message.text}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1 bg-white rounded-xl shadow-sm p-4">
            <h2 className="text-lg font-bold text-slate-900 mb-4">Pagina's</h2>
            <div className="space-y-2">
              {pages.map((page) => (
                <button
                  key={page.id}
                  onClick={() => setSelectedPage(page)}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                    selectedPage?.id === page.id
                      ? 'bg-sky-100 border-2 border-yopex-green text-sky-900'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-700'
                  }`}
                >
                  <div className="font-semibold">{page.title_nl}</div>
                  <div className="text-sm text-slate-500">{page.page_key}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3 bg-white rounded-xl shadow-sm p-6">
            {selectedPage ? (
              <div className="space-y-6">
                <div className="flex items-center gap-4 border-b pb-4">
                  <button
                    onClick={() => setEditMode('page')}
                    className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                      editMode === 'page'
                        ? 'bg-sky-600 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    Pagina Info
                  </button>
                  <button
                    onClick={() => setEditMode('sections')}
                    className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                      editMode === 'sections'
                        ? 'bg-sky-600 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    Content Secties ({selectedPage.sections.length})
                  </button>
                </div>

                {editMode === 'page' ? (
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedPage.published}
                          onChange={(e) => updatePageField('published', e.target.checked)}
                          className="w-5 h-5 text-sky-600 rounded"
                        />
                        <span className="font-semibold text-slate-700">Gepubliceerd</span>
                      </label>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                          Titel (Nederlands)
                        </label>
                        <input
                          type="text"
                          value={selectedPage.title_nl}
                          onChange={(e) => updatePageField('title_nl', e.target.value)}
                          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                          Title (English)
                        </label>
                        <input
                          type="text"
                          value={selectedPage.title_en}
                          onChange={(e) => updatePageField('title_en', e.target.value)}
                          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                          Meta Description (Nederlands)
                        </label>
                        <textarea
                          value={selectedPage.meta_description_nl}
                          onChange={(e) => updatePageField('meta_description_nl', e.target.value)}
                          rows={3}
                          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                          Meta Description (English)
                        </label>
                        <textarea
                          value={selectedPage.meta_description_en}
                          onChange={(e) => updatePageField('meta_description_en', e.target.value)}
                          rows={3}
                          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {selectedPage.sections.map((section) => (
                      <div
                        key={section.id}
                        className="border-2 border-slate-200 rounded-xl p-6 space-y-4"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="text-lg font-bold text-slate-900">
                              {section.section_key}
                            </h3>
                            <p className="text-sm text-slate-500">Order: {section.section_order}</p>
                          </div>
                          <button
                            onClick={() => toggleSectionVisibility(section.id)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-colors ${
                              section.visible
                                ? 'bg-green-100 text-green-700 hover:bg-green-200'
                                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                            }`}
                          >
                            {section.visible ? (
                              <>
                                <Eye className="w-4 h-4" />
                                Zichtbaar
                              </>
                            ) : (
                              <>
                                <EyeOff className="w-4 h-4" />
                                Verborgen
                              </>
                            )}
                          </button>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">
                              Content (Nederlands) - JSON
                            </label>
                            <textarea
                              value={JSON.stringify(section.content_nl, null, 2)}
                              onChange={(e) =>
                                updateSectionContent(section.id, 'nl', e.target.value)
                              }
                              rows={10}
                              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent font-mono text-sm"
                              spellCheck={false}
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">
                              Content (English) - JSON
                            </label>
                            <textarea
                              value={JSON.stringify(section.content_en, null, 2)}
                              onChange={(e) =>
                                updateSectionContent(section.id, 'en', e.target.value)
                              }
                              rows={10}
                              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent font-mono text-sm"
                              spellCheck={false}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-12">
                <FileText className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-600">Selecteer een pagina om te bewerken</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
