import React, { useEffect, useState } from 'react';
import { Plus, Trash2, Edit2, BookOpen, Upload } from 'lucide-react';
import { ARCHIVE_ENTRIES } from '../data/archive';

const DELETED_STATIC_KEY = 'tdb_deleted_static_archive_ids';

interface ArchiveItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  era: string;
  locationOrOrigin: string;
  summary: string;
  content: string;
  imageUrl?: string | null;
  featured: boolean;
}

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function ArchiveManagement() {
  const [items, setItems] = useState<ArchiveItem[]>([]);
  const [deletedStaticIds, setDeletedStaticIds] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(DELETED_STATIC_KEY) || '[]');
    } catch {
      return [];
    }
  });
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [form, setForm] = useState({
    title: '',
    subtitle: '',
    category: '',
    era: '',
    locationOrOrigin: '',
    summary: '',
    content: '',
    imageUrl: '',
    featured: false,
  });

  const token = localStorage.getItem('token');

  const fetchItems = () => {
    setLoading(true);
    fetch(`${API_URL}/api/admin/archive`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setItems(data);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setForm({
      title: '',
      subtitle: '',
      category: '',
      era: '',
      locationOrOrigin: '',
      summary: '',
      content: '',
      imageUrl: '',
      featured: false,
    });
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('image', file);
      const res = await fetch(`${API_URL}/api/upload`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      const data = await res.json();
      if (res.ok && data.imageUrl) {
        setForm((prev) => ({ ...prev, imageUrl: data.imageUrl }));
      }
    } catch (err) {
      console.error('Upload error:', err);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const url = editingId ? `${API_URL}/api/admin/archive/${editingId}` : `${API_URL}/api/admin/archive`;
    const method = editingId ? 'PUT' : 'POST';

    const res = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      resetForm();
      fetchItems();
    }
  };

  const handleEdit = (item: ArchiveItem) => {
    setEditingId(item.id);
    setForm({
      title: item.title,
      subtitle: item.subtitle || '',
      category: item.category,
      era: item.era,
      locationOrOrigin: item.locationOrOrigin || '',
      summary: item.summary,
      content: item.content,
      imageUrl: item.imageUrl || '',
      featured: item.featured,
    });
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Bu arşiv kaydını silmek istediğinize emin misiniz?')) return;
    const res = await fetch(`${API_URL}/api/admin/archive/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) fetchItems();
  };

  const handleDeleteStatic = (id: string) => {
    if (!confirm('Bu mevcut arşiv kaydını siteden kaldırmak istediğinize emin misiniz?')) return;
    const next = [...deletedStaticIds, id];
    setDeletedStaticIds(next);
    localStorage.setItem(DELETED_STATIC_KEY, JSON.stringify(next));
  };

  const visibleStaticEntries = ARCHIVE_ENTRIES.filter((e) => !deletedStaticIds.includes(e.id));

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">KTDB Arşiv Yönetimi</h1>
        <p className="text-slate-400 text-sm mt-1">Arşiv kayıtlarını ekleyin, düzenleyin veya silin.</p>
      </div>

      <form onSubmit={handleSubmit} className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
        <h2 className="text-lg font-semibold text-white">
          {editingId ? 'Arşiv Kaydını Düzenle' : 'Yeni Arşiv Kaydı Ekle'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            required
            placeholder="Başlık"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white"
          />
          <input
            type="text"
            placeholder="Alt Başlık"
            value={form.subtitle}
            onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
            className="px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white"
          />
          <input
            type="text"
            required
            placeholder="Kategori (örn. Tarih, Edebiyat)"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white"
          />
          <input
            type="text"
            required
            placeholder="Dönem / Yıl"
            value={form.era}
            onChange={(e) => setForm({ ...form, era: e.target.value })}
            className="px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white"
          />
          <input
            type="text"
            placeholder="Konum / Köken"
            value={form.locationOrOrigin}
            onChange={(e) => setForm({ ...form, locationOrOrigin: e.target.value })}
            className="px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white"
          />
          <div className="flex items-center gap-2">
            <label className="flex-1 flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-slate-950 border border-dashed border-slate-700 hover:border-amber-500 text-slate-300 text-sm cursor-pointer transition">
              <Upload className="w-4 h-4 text-amber-400" />
              <span>{uploading ? 'Yükleniyor...' : form.imageUrl ? 'Görsel Seçildi (Değiştir)' : 'Cihazdan Görsel Seç'}</span>
              <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            </label>
            {form.imageUrl && (
              <img
                src={form.imageUrl.startsWith('http') || form.imageUrl.startsWith('data:') ? form.imageUrl : `${API_URL}${form.imageUrl}`}
                alt="Önizleme"
                className="w-11 h-11 rounded-lg object-cover border border-slate-700 shrink-0"
              />
            )}
          </div>
        </div>
        <textarea
          rows={2}
          required
          placeholder="Özet"
          value={form.summary}
          onChange={(e) => setForm({ ...form, summary: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white"
        />
        <textarea
          rows={4}
          required
          placeholder="Detaylı İçerik"
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white"
        />
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-sm text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => setForm({ ...form, featured: e.target.checked })}
              className="rounded"
            />
            Öne Çıkan
          </label>
          <div className="flex gap-2">
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700"
              >
                İptal
              </button>
            )}
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold"
            >
              <Plus className="w-4 h-4" />
              {editingId ? 'Güncelle' : 'Arşive Ekle'}
            </button>
          </div>
        </div>
      </form>

      <div className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-slate-400">Yükleniyor...</div>
        ) : items.length === 0 && visibleStaticEntries.length === 0 ? (
          <div className="p-8 text-center text-slate-400">Henüz arşiv kaydı eklenmemiş.</div>
        ) : (
          <div className="divide-y divide-slate-800">
            {items.map((item) => (
              <div key={item.id} className="p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-12 h-12 rounded-lg bg-slate-800 flex items-center justify-center shrink-0 overflow-hidden">
                    {item.imageUrl ? (
                      <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
                    ) : (
                      <BookOpen className="w-6 h-6 text-slate-500" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-white truncate">{item.title}</p>
                    <p className="text-xs text-slate-400">
                      {item.category} · {item.era}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => handleEdit(item)}
                    className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200"
                    title="Düzenle"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400"
                    title="Sil"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
            {visibleStaticEntries.map((entry) => (
              <div key={entry.id} className="p-4 flex items-center justify-between gap-4 bg-slate-900/50">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-12 h-12 rounded-lg bg-slate-800 flex items-center justify-center shrink-0 overflow-hidden">
                    {entry.imageUrl ? (
                      <img src={entry.imageUrl} alt={entry.title} className="w-full h-full object-cover" />
                    ) : (
                      <BookOpen className="w-6 h-6 text-slate-500" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-white truncate">{entry.title}</p>
                    <p className="text-xs text-slate-400">
                      {entry.category} · {entry.era} · <span className="text-amber-400">Mevcut Arşiv</span>
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => handleDeleteStatic(entry.id)}
                    className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400"
                    title="Sil"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
