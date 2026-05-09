import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Save } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminSiteSettings() {
  const { api } = useAuth();
  const [settings, setSettings] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.get('/admin/site-settings').then(({ data }) => data.success && setSettings(data.settings)).catch(console.error);
  }, [api]);

  const update = (path, value) => {
    const s = { ...settings };
    const keys = path.split('.');
    let obj = s;
    for (let i = 0; i < keys.length - 1; i++) obj = obj[keys[i]];
    obj[keys[keys.length - 1]] = value;
    setSettings(s);
  };

  const save = async () => {
    setSaving(true);
    try {
      const { data } = await api.put('/admin/site-settings', settings);
      if (data.success) toast.success('Settings saved!');
    } catch { toast.error('Failed to save'); }
    finally { setSaving(false); }
  };

  if (!settings) return <div className="h-48 bg-white rounded-card animate-pulse" />;

  const fields = [
    { label: 'Phone Number', path: 'contactInfo.phone', ph: '+91 99999 99999' },
    { label: 'WhatsApp Number', path: 'contactInfo.whatsapp', ph: '919999999999' },
    { label: 'Address', path: 'contactInfo.address', ph: 'City, State, India' },
    { label: 'Working Hours', path: 'contactInfo.hours', ph: 'Mon-Sat: 10 AM - 8 PM' },
    { label: 'Hero Tagline', path: 'heroTagline', ph: 'Elegant Beauty, Timeless Grace' },
    { label: 'Hero Subtitle', path: 'heroSubtitle', ph: 'Your Dream Bridal Look Starts Here' },
  ];

  const getValue = (path) => {
    const keys = path.split('.');
    let obj = settings;
    for (const k of keys) obj = obj?.[k];
    return obj || '';
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-heading text-2xl font-bold text-dark-text">Site Settings</h1>
          <p className="font-body text-sm text-medium-text mt-1">Update website contact info and content.</p>
        </div>
        <button onClick={save} disabled={saving}
          className="flex items-center gap-2 px-5 py-2.5 bg-deep-pink text-white rounded-btn font-body text-sm font-semibold shadow-btn hover:bg-deep-pink-hover transition-all disabled:opacity-60">
          <Save size={16} /> {saving ? 'Saving...' : 'Save'}
        </button>
      </div>

      <div className="bg-white rounded-card shadow-card p-6 space-y-5">
        <h2 className="font-heading text-lg font-semibold text-dark-text border-b pb-3">Contact Information</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {fields.slice(0, 4).map((f) => (
            <div key={f.path}>
              <label className="block font-body text-sm font-medium text-dark-text mb-1">{f.label}</label>
              <input type="text" value={getValue(f.path)} onChange={(e) => update(f.path, e.target.value)} placeholder={f.ph}
                className="w-full px-3 py-2.5 rounded-btn border border-gray-200 font-body text-sm focus:outline-none focus:border-deep-pink" />
            </div>
          ))}
        </div>

        <h2 className="font-heading text-lg font-semibold text-dark-text border-b pb-3 pt-4">Hero Section</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {fields.slice(4).map((f) => (
            <div key={f.path}>
              <label className="block font-body text-sm font-medium text-dark-text mb-1">{f.label}</label>
              <input type="text" value={getValue(f.path)} onChange={(e) => update(f.path, e.target.value)} placeholder={f.ph}
                className="w-full px-3 py-2.5 rounded-btn border border-gray-200 font-body text-sm focus:outline-none focus:border-deep-pink" />
            </div>
          ))}
        </div>

        <h2 className="font-heading text-lg font-semibold text-dark-text border-b pb-3 pt-4">About Section</h2>
        <div>
          <label className="block font-body text-sm font-medium text-dark-text mb-1">About Text</label>
          <textarea value={settings.aboutText || ''} onChange={(e) => update('aboutText', e.target.value)} rows={4} placeholder="Write about your salon..."
            className="w-full px-3 py-2.5 rounded-btn border border-gray-200 font-body text-sm focus:outline-none focus:border-deep-pink resize-none" />
        </div>
      </div>
    </div>
  );
}
