import { useState, useEffect } from 'react';
import { apiService } from '../../utils/apiService';

interface NoticeFormProps {
  isOpen: boolean;
  onClose: () => void;
  onNoticeCreated: () => void;
  editingNotice: any | null;
}

export default function NoticeForm({ isOpen, onClose, onNoticeCreated, editingNotice }: NoticeFormProps) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [category, setCategory] = useState('GENERAL');
  const [priority, setPriority] = useState('NORMAL');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (editingNotice) {
      setTitle(editingNotice.title);
      setBody(editingNotice.body);
      setCategory(editingNotice.category);
      setPriority(editingNotice.priority);
    } else {
      resetForm();
    }
  }, [editingNotice, isOpen]);

  const resetForm = () => {
    setTitle('');
    setBody('');
    setCategory('GENERAL');
    setPriority('NORMAL');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (editingNotice) {
        await apiService.updateNotice(editingNotice.id, { title, body, category, priority });
      } else {
        await apiService.createNotice({ title, body, category, priority });
      }
      resetForm();
      onNoticeCreated();
      onClose();
    } catch (err: any) {
      alert(err.message || 'Error saving notice');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs transition-all">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-200 p-6 animate-in fade-in zoom-in-95 duration-150">
        
        {/* Clean Header */}
        <div className="flex items-center justify-between border-b pb-3 mb-5">
          <h2 className="text-lg font-bold text-slate-950">
            {editingNotice ? 'Edit Notice Details' : 'Create New Notice'}
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 text-sm p-1">
            ✕
          </button>
        </div>

        {/* Standard Simple Form Input Stack */}
        <form onSubmit={handleSubmit} className="space-y-4" autoComplete="off">
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              autoComplete="off"
              name="notice-title-field"
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white transition"
              placeholder="Enter notice title"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Description</label>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={4}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white transition resize-none"
              placeholder="Enter details here..."
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-2 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 bg-white transition"
              >
                <option value="GENERAL">General</option>
                <option value="EXAM">Exam</option>
                <option value="EVENT">Event</option>
                <option value="ACADEMIC">Academic</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full px-2 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 bg-white transition"
              >
                <option value="NORMAL">Normal</option>
                <option value="URGENT">Urgent 🔴</option>
              </select>
            </div>
          </div>

          {/* Action Footer Buttons */}
          <div className="flex gap-3 pt-4 border-t mt-6">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold py-2.5 rounded-xl text-sm transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-xl text-sm transition shadow-sm disabled:bg-slate-300"
            >
              {loading ? 'Saving...' : editingNotice ? 'Update Notice' : 'Publish Notice'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}