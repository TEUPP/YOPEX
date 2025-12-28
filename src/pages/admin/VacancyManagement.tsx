import { useEffect, useState } from 'react';
import { supabase, Vacancy } from '../../lib/supabase';
import AdminLayout from '../../components/admin/AdminLayout';
import { Plus, Edit2, Trash2, Eye, EyeOff } from 'lucide-react';

export default function VacancyManagement() {
  const [vacancies, setVacancies] = useState<Vacancy[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingVacancy, setEditingVacancy] = useState<Vacancy | null>(null);
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    title_nl: '',
    title_en: '',
    description_nl: '',
    description_en: '',
    location: '',
    employment_type: 'full-time' as const,
    salary_range: '',
    requirements_nl: [''],
    requirements_en: [''],
    published: false,
    application_email: 'careers@yopex.eu',
    closes_at: '',
  });

  useEffect(() => {
    loadVacancies();
  }, []);

  async function loadVacancies() {
    try {
      const { data, error } = await supabase
        .from('vacancies')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setVacancies(data || []);
    } catch (error) {
      console.error('Error loading vacancies:', error);
    } finally {
      setLoading(false);
    }
  }

  function handleEdit(vacancy: Vacancy) {
    setEditingVacancy(vacancy);
    setFormData({
      title_nl: vacancy.title_nl,
      title_en: vacancy.title_en,
      description_nl: vacancy.description_nl,
      description_en: vacancy.description_en,
      location: vacancy.location,
      employment_type: vacancy.employment_type,
      salary_range: vacancy.salary_range,
      requirements_nl: vacancy.requirements_nl.length > 0 ? vacancy.requirements_nl : [''],
      requirements_en: vacancy.requirements_en.length > 0 ? vacancy.requirements_en : [''],
      published: vacancy.published,
      application_email: vacancy.application_email,
      closes_at: vacancy.closes_at ? vacancy.closes_at.split('T')[0] : '',
    });
    setShowForm(true);
  }

  function resetForm() {
    setEditingVacancy(null);
    setFormData({
      title_nl: '',
      title_en: '',
      description_nl: '',
      description_en: '',
      location: '',
      employment_type: 'full-time',
      salary_range: '',
      requirements_nl: [''],
      requirements_en: [''],
      published: false,
      application_email: 'careers@yopex.eu',
      closes_at: '',
    });
    setShowForm(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
      const vacancyData = {
        ...formData,
        requirements_nl: formData.requirements_nl.filter(r => r.trim() !== ''),
        requirements_en: formData.requirements_en.filter(r => r.trim() !== ''),
        closes_at: formData.closes_at || null,
      };

      if (editingVacancy) {
        const { error } = await supabase
          .from('vacancies')
          .update(vacancyData)
          .eq('id', editingVacancy.id);

        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('vacancies')
          .insert(vacancyData);

        if (error) throw error;
      }

      await loadVacancies();
      resetForm();
    } catch (error) {
      console.error('Error saving vacancy:', error);
      alert('Failed to save vacancy');
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Are you sure you want to delete this vacancy?')) return;

    try {
      const { error } = await supabase
        .from('vacancies')
        .delete()
        .eq('id', id);

      if (error) throw error;
      await loadVacancies();
    } catch (error) {
      console.error('Error deleting vacancy:', error);
      alert('Failed to delete vacancy');
    }
  }

  async function togglePublished(id: string, currentStatus: boolean) {
    try {
      const { error } = await supabase
        .from('vacancies')
        .update({ published: !currentStatus })
        .eq('id', id);

      if (error) throw error;
      await loadVacancies();
    } catch (error) {
      console.error('Error toggling published status:', error);
      alert('Failed to update status');
    }
  }

  function addRequirement(lang: 'nl' | 'en') {
    const key = `requirements_${lang}` as 'requirements_nl' | 'requirements_en';
    setFormData(prev => ({
      ...prev,
      [key]: [...prev[key], ''],
    }));
  }

  function updateRequirement(lang: 'nl' | 'en', index: number, value: string) {
    const key = `requirements_${lang}` as 'requirements_nl' | 'requirements_en';
    const requirements = [...formData[key]];
    requirements[index] = value;
    setFormData(prev => ({ ...prev, [key]: requirements }));
  }

  function removeRequirement(lang: 'nl' | 'en', index: number) {
    const key = `requirements_${lang}` as 'requirements_nl' | 'requirements_en';
    const requirements = formData[key].filter((_, i) => i !== index);
    setFormData(prev => ({ ...prev, [key]: requirements.length > 0 ? requirements : [''] }));
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Vacatures</h1>
            <p className="text-slate-600 mt-2">Manage job postings</p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors inline-flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            New Vacancy
          </button>
        </div>

        {showForm && (
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              {editingVacancy ? 'Edit Vacancy' : 'Create New Vacancy'}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Title (Dutch) *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title_nl}
                    onChange={(e) => setFormData(prev => ({ ...prev, title_nl: e.target.value }))}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Title (English) *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title_en}
                    onChange={(e) => setFormData(prev => ({ ...prev, title_en: e.target.value }))}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Location *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.location}
                    onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Employment Type *
                  </label>
                  <select
                    required
                    value={formData.employment_type}
                    onChange={(e) => setFormData(prev => ({ ...prev, employment_type: e.target.value as any }))}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="full-time">Full-time</option>
                    <option value="part-time">Part-time</option>
                    <option value="contract">Contract</option>
                    <option value="freelance">Freelance</option>
                    <option value="internship">Internship</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Salary Range
                  </label>
                  <input
                    type="text"
                    value={formData.salary_range}
                    onChange={(e) => setFormData(prev => ({ ...prev, salary_range: e.target.value }))}
                    placeholder="€40,000 - €50,000"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Application Deadline
                  </label>
                  <input
                    type="date"
                    value={formData.closes_at}
                    onChange={(e) => setFormData(prev => ({ ...prev, closes_at: e.target.value }))}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Description (Dutch) *
                </label>
                <textarea
                  required
                  rows={6}
                  value={formData.description_nl}
                  onChange={(e) => setFormData(prev => ({ ...prev, description_nl: e.target.value }))}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Description (English) *
                </label>
                <textarea
                  required
                  rows={6}
                  value={formData.description_en}
                  onChange={(e) => setFormData(prev => ({ ...prev, description_en: e.target.value }))}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Requirements (Dutch)
                </label>
                {formData.requirements_nl.map((req, index) => (
                  <div key={index} className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={req}
                      onChange={(e) => updateRequirement('nl', index, e.target.value)}
                      className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Requirement..."
                    />
                    <button
                      type="button"
                      onClick={() => removeRequirement('nl', index)}
                      className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => addRequirement('nl')}
                  className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                >
                  + Add requirement
                </button>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Requirements (English)
                </label>
                {formData.requirements_en.map((req, index) => (
                  <div key={index} className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={req}
                      onChange={(e) => updateRequirement('en', index, e.target.value)}
                      className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Requirement..."
                    />
                    <button
                      type="button"
                      onClick={() => removeRequirement('en', index)}
                      className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => addRequirement('en')}
                  className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                >
                  + Add requirement
                </button>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="published"
                  checked={formData.published}
                  onChange={(e) => setFormData(prev => ({ ...prev, published: e.target.checked }))}
                  className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                />
                <label htmlFor="published" className="text-sm font-medium text-slate-700">
                  Publish immediately
                </label>
              </div>

              <div className="flex gap-4">
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                >
                  {editingVacancy ? 'Update Vacancy' : 'Create Vacancy'}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="bg-slate-200 hover:bg-slate-300 text-slate-700 font-semibold py-3 px-6 rounded-lg transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {loading ? (
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="animate-pulse space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-32 bg-slate-200 rounded-lg"></div>
              ))}
            </div>
          </div>
        ) : vacancies.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center shadow-sm">
            <h3 className="text-xl font-semibold text-slate-900 mb-2">No vacancies yet</h3>
            <p className="text-slate-600 mb-6">Create your first job posting</p>
          </div>
        ) : (
          <div className="space-y-4">
            {vacancies.map((vacancy) => (
              <div key={vacancy.id} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-bold text-slate-900">{vacancy.title_nl}</h3>
                      <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                        vacancy.published
                          ? 'bg-green-100 text-green-700'
                          : 'bg-slate-100 text-slate-700'
                      }`}>
                        {vacancy.published ? 'Published' : 'Draft'}
                      </span>
                      <span className="px-3 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-700 capitalize">
                        {vacancy.employment_type}
                      </span>
                    </div>
                    <p className="text-slate-600 mb-4">{vacancy.location}</p>
                    <p className="text-slate-700 line-clamp-2">{vacancy.description_nl}</p>
                  </div>

                  <div className="flex gap-2 ml-4">
                    <button
                      onClick={() => togglePublished(vacancy.id, vacancy.published)}
                      className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                      title={vacancy.published ? 'Unpublish' : 'Publish'}
                    >
                      {vacancy.published ? <EyeOff className="w-5 h-5 text-slate-600" /> : <Eye className="w-5 h-5 text-slate-600" />}
                    </button>
                    <button
                      onClick={() => handleEdit(vacancy)}
                      className="p-2 hover:bg-blue-50 rounded-lg transition-colors"
                      title="Edit"
                    >
                      <Edit2 className="w-5 h-5 text-blue-600" />
                    </button>
                    <button
                      onClick={() => handleDelete(vacancy.id)}
                      className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-5 h-5 text-red-600" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
