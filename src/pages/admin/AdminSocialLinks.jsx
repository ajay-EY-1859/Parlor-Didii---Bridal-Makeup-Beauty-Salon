import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Plus, Trash2, Save, Globe, Instagram, Facebook, Twitter, Youtube, Linkedin } from 'lucide-react';
import toast from 'react-hot-toast';

const iconOptions = [
  { name: 'Instagram', icon: Instagram },
  { name: 'Facebook', icon: Facebook },
  { name: 'Twitter', icon: Twitter },
  { name: 'Youtube', icon: Youtube },
  { name: 'Linkedin', icon: Linkedin },
  { name: 'Globe', icon: Globe },
];

export default function AdminSocialLinks() {
  const { api } = useAuth();
  const [links, setLinks] = useState([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.get('/admin/social-links')
      .then(({ data }) => data.success && setLinks(data.socialLinks))
      .catch(console.error);
  }, [api]);

  const addLink = () => setLinks([...links, { platform: '', url: '', icon: 'Globe' }]);

  const updateLink = (i, field, value) => {
    const updated = [...links];
    updated[i] = { ...updated[i], [field]: value };
    // Auto-set icon when platform is selected
    if (field === 'platform') {
      const match = iconOptions.find((o) => o.name.toLowerCase() === value.toLowerCase());
      if (match) updated[i].icon = match.name;
    }
    setLinks(updated);
  };

  const removeLink = (i) => setLinks(links.filter((_, idx) => idx !== i));

  const save = async () => {
    setSaving(true);
    try {
      const { data } = await api.put('/admin/social-links', { socialLinks: links });
      if (data.success) {
        setLinks(data.socialLinks);
        toast.success('Social links saved!');
      }
    } catch (err) {
      toast.error('Failed to save');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-heading text-2xl font-bold text-dark-text">Social Links</h1>
          <p className="font-body text-sm text-medium-text mt-1">Manage social media links that appear in the website footer.</p>
        </div>
        <button onClick={save} disabled={saving}
          className="flex items-center gap-2 px-5 py-2.5 bg-deep-pink text-white rounded-btn font-body text-sm font-semibold shadow-btn hover:bg-deep-pink-hover transition-all disabled:opacity-60">
          <Save size={16} /> {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>

      <div className="bg-white rounded-card shadow-card p-6 space-y-4">
        {links.length === 0 && (
          <p className="font-body text-sm text-medium-text text-center py-8">No social links added yet. Click "Add Link" to get started.</p>
        )}

        {links.map((link, i) => {
          const IconComp = iconOptions.find((o) => o.name === link.icon)?.icon || Globe;
          return (
            <div key={i} className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg border border-gray-100">
              <div className="w-10 h-10 rounded-lg bg-deep-pink/10 flex items-center justify-center flex-shrink-0">
                <IconComp size={20} className="text-deep-pink" />
              </div>

              <select value={link.icon} onChange={(e) => updateLink(i, 'icon', e.target.value)}
                className="px-3 py-2 rounded-btn border border-gray-200 font-body text-sm bg-white focus:outline-none focus:border-deep-pink w-32">
                {iconOptions.map((o) => <option key={o.name} value={o.name}>{o.name}</option>)}
              </select>

              <input type="text" value={link.platform} onChange={(e) => updateLink(i, 'platform', e.target.value)}
                placeholder="Platform name" className="flex-1 px-3 py-2 rounded-btn border border-gray-200 font-body text-sm focus:outline-none focus:border-deep-pink min-w-0" />

              <input type="url" value={link.url} onChange={(e) => updateLink(i, 'url', e.target.value)}
                placeholder="https://..." className="flex-[2] px-3 py-2 rounded-btn border border-gray-200 font-body text-sm focus:outline-none focus:border-deep-pink min-w-0" />

              <button onClick={() => removeLink(i)} className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all">
                <Trash2 size={18} />
              </button>
            </div>
          );
        })}

        <button onClick={addLink}
          className="w-full flex items-center justify-center gap-2 py-3 border-2 border-dashed border-gray-200 rounded-lg text-medium-text hover:border-deep-pink hover:text-deep-pink transition-all font-body text-sm">
          <Plus size={18} /> Add Social Link
        </button>
      </div>

      {/* Live Preview */}
      <div className="mt-6 bg-dark-text rounded-card p-6">
        <h3 className="font-body text-sm font-medium text-white/60 mb-4">Footer Preview</h3>
        <div className="flex gap-3">
          {links.filter((l) => l.url).map((l, i) => {
            const IC = iconOptions.find((o) => o.name === l.icon)?.icon || Globe;
            return (
              <a key={i} href={l.url} target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:bg-deep-pink/20 hover:text-deep-pink transition-all border border-white/10">
                <IC size={18} />
              </a>
            );
          })}
          {links.filter((l) => l.url).length === 0 && (
            <p className="font-body text-sm text-white/30">Add links above to see preview</p>
          )}
        </div>
      </div>
    </div>
  );
}
