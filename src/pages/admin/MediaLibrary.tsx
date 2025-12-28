import { useEffect, useState } from 'react';
import { supabase, MediaItem } from '../../lib/supabase';
import AdminLayout from '../../components/admin/AdminLayout';
import { Upload, Search, Trash2, Edit2, Download } from 'lucide-react';

export default function MediaLibrary() {
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    loadMedia();
  }, []);

  async function loadMedia() {
    try {
      const { data, error } = await supabase
        .from('media_library')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setMedia(data || []);
    } catch (error) {
      console.error('Error loading media:', error);
    } finally {
      setLoading(false);
    }
  }

  async function handleFileUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);

    try {
      for (const file of Array.from(files)) {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
        const filePath = fileName;

        const { error: uploadError } = await supabase.storage
          .from('media')
          .upload(filePath, file);

        if (uploadError) throw uploadError;

        const { data: { publicUrl } } = supabase.storage
          .from('media')
          .getPublicUrl(filePath);

        const { error: dbError } = await supabase
          .from('media_library')
          .insert({
            filename: file.name,
            storage_path: filePath,
            file_type: file.type,
            file_size: file.size,
            alt_text_nl: '',
            alt_text_en: '',
            tags: [],
          });

        if (dbError) throw dbError;
      }

      await loadMedia();
    } catch (error) {
      console.error('Error uploading file:', error);
      alert('Failed to upload file');
    } finally {
      setUploading(false);
    }
  }

  async function handleDelete(id: string, storagePath: string) {
    if (!confirm('Are you sure you want to delete this media item?')) return;

    try {
      await supabase.storage.from('media').remove([storagePath]);

      const { error } = await supabase
        .from('media_library')
        .delete()
        .eq('id', id);

      if (error) throw error;
      await loadMedia();
    } catch (error) {
      console.error('Error deleting media:', error);
      alert('Failed to delete media item');
    }
  }

  const filteredMedia = media.filter((item) =>
    item.filename.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Media Library</h1>
            <p className="text-slate-600 mt-2">Manage images and files</p>
          </div>
          <label className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold cursor-pointer transition-colors inline-flex items-center gap-2">
            <Upload className="w-5 h-5" />
            {uploading ? 'Uploading...' : 'Upload Files'}
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleFileUpload}
              disabled={uploading}
              className="hidden"
            />
          </label>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by filename or tags..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white rounded-xl p-4 shadow-sm animate-pulse">
                <div className="aspect-video bg-slate-200 rounded-lg mb-3"></div>
                <div className="h-4 bg-slate-200 rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-slate-200 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        ) : filteredMedia.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center shadow-sm">
            <Upload className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-slate-900 mb-2">No media files</h3>
            <p className="text-slate-600 mb-6">Upload images to get started</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredMedia.map((item) => {
              const publicUrl = `${import.meta.env.VITE_SUPABASE_URL}/storage/v1/object/public/media/${item.storage_path}`;

              return (
                <div key={item.id} className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow group">
                  <div className="aspect-video bg-slate-100 rounded-lg mb-3 overflow-hidden relative">
                    {item.file_type.startsWith('image/') ? (
                      <img
                        src={publicUrl}
                        alt={item.alt_text_en || item.filename}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-400">
                        <Upload className="w-12 h-12" />
                      </div>
                    )}
                    <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                      <button
                        onClick={() => window.open(publicUrl, '_blank')}
                        className="p-2 bg-white rounded-lg shadow-lg hover:bg-slate-50"
                        title="Download"
                      >
                        <Download className="w-4 h-4 text-slate-700" />
                      </button>
                      <button
                        onClick={() => handleDelete(item.id, item.storage_path)}
                        className="p-2 bg-white rounded-lg shadow-lg hover:bg-red-50"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </button>
                    </div>
                  </div>
                  <h3 className="font-semibold text-slate-900 truncate mb-1" title={item.filename}>
                    {item.filename}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {(item.file_size / 1024).toFixed(1)} KB
                  </p>
                  {item.tags.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {item.tags.map((tag) => (
                        <span key={tag} className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
