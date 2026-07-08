import { useState, useEffect } from 'react';
import type { GetServerSideProps } from 'next';
import { prisma } from '../utils/prisma';
import NoticeForm from '../component/NoticeForm/page';
import NoticeCard from '../component/NoticeCard/page';
import { apiService } from '../utils/apiService';

export default function Home() {
  const [notices, setNotices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Edit logic variables inside home
  const [editId, setEditId] = useState<number | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editBody, setEditBody] = useState('');

  // 1. GET INTEGRATION ON HOME PAGE LOAD
  const loadNotices = async () => {
    try {
      setLoading(true);
      const data = await apiService.getAllNotices();
      setNotices(data);
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotices();
  }, []);

  // 2. DELETE INTEGRATION ON HOME
  const handleDelete = async (id: number) => {
    if (!confirm('Uda dein is notice ko?')) return;
    try {
      await apiService.deleteNotice(id);
      setNotices((prev) => prev.filter((n) => n.id !== id));
    } catch (err: any) {
      alert(err.message);
    }
  };

  // 3. PUT (Update/Edit Save) INTEGRATION ON HOME
  const handleUpdateSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editId) return;

    // Find existing to preserve category/priority or change them if needed
    const existing = notices.find((n) => n.id === editId);

    try {
      await apiService.updateNotice(editId, {
        title: editTitle,
        body: editBody,
        category: existing?.category || 'GENERAL',
        priority: existing?.priority || 'NORMAL'
      });
      
      // Reset edit state and refresh data
      setEditId(null);
      loadNotices();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const startEdit = (notice: any) => {
    setEditId(notice.id);
    setEditTitle(notice.title);
    setEditBody(notice.body);
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6 font-sans">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Left Side: Dynamic Forms Pane */}
        <div className="bg-white p-5 rounded-xl shadow-sm border h-fit">
          {editId ? (
            /* PUT/EDIT Inline Form */
            <form onSubmit={handleUpdateSave} className="space-y-4">
              <h2 className="text-lg font-bold text-blue-600">✏️ Quick Edit Notice</h2>
              <div>
                <label className="text-xs font-bold text-slate-500">Title</label>
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full px-3 py-1.5 border rounded text-slate-800 text-sm"
                  required
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500">Body</label>
                <textarea
                  value={editBody}
                  onChange={(e) => setEditBody(e.target.value)}
                  rows={3}
                  className="w-full px-3 py-1.5 border rounded text-slate-800 text-sm"
                  required
                />
              </div>
              <div className="flex gap-2">
                <button type="submit" className="flex-1 bg-blue-600 text-white py-1.5 rounded text-xs font-medium">
                  Save Changes
                </button>
                <button type="button" onClick={() => setEditId(null)} className="px-3 py-1.5 border rounded text-xs">
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            /* POST Form for Creation */
            <>
              <h2 className="text-lg font-bold text-slate-800 mb-3">📢 Post New Notice</h2>
              <NoticeForm onNoticeCreated={loadNotices} />
            </>
          )}
        </div>

        {/* Right Side: Notices List Screen */}
        <div className="md:col-span-2 space-y-4">
          <h1 className="text-2xl font-black text-slate-900 border-b pb-2">📌 Campus Announcements</h1>
          
          {loading ? (
            <p className="text-sm text-slate-500">Refreshing board...</p>
          ) : notices.length === 0 ? (
            <p className="text-sm text-slate-400 bg-white p-6 rounded-xl border text-center">Board is clean right now.</p>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {notices.map((notice) => (
                <NoticeCard
                  key={notice.id}
                  notice={notice}
                  onDeleteClick={handleDelete}
                  onEditClick={startEdit}
                />
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

