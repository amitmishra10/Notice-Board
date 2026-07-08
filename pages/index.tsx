import { useState, useEffect } from 'react';
import type { GetServerSideProps } from 'next';
import { prisma } from '../utils/prisma';
import NoticeForm from '../component/NoticeForm/page';
import NoticeCard from '../component/NoticeCard/page';
import { apiService } from '../utils/apiService';

export default function Home() {
  const [notices, setNotices] = useState<any[]>([]);
  const [filteredNotices, setFilteredNotices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [activeCategory, setActiveCategory] = useState('ALL');

  // Modals Controller states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingNotice, setEditingNotice] = useState<any | null>(null);
  const [deleteTargetId, setDeleteTargetId] = useState<number | null>(null);

  const loadNotices = async () => {
    try {
      setLoading(true);
      const data = await apiService.getAllNotices();
      setNotices(data);
      setFilteredNotices(data);
    } catch (err: any) {
      console.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setMounted(true);
    loadNotices();
  }, []);

  useEffect(() => {
    if (activeCategory === 'ALL') {
      setFilteredNotices(notices);
    } else {
      setFilteredNotices(notices.filter(n => n.category === activeCategory));
    }
  }, [activeCategory, notices]);

  const executeCustomDelete = async () => {
    if (!deleteTargetId) return;
    try {
      await apiService.deleteNotice(deleteTargetId);
      setNotices((prev) => prev.filter((n) => n.id !== deleteTargetId));
      setDeleteTargetId(null);
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleEditTrigger = (notice: any) => {
    setEditingNotice(notice);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingNotice(null);
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 antialiased selection:bg-indigo-100">
      
      <NoticeForm 
        isOpen={isModalOpen} 
        onClose={handleCloseModal} 
        onNoticeCreated={loadNotices} 
        editingNotice={editingNotice}
      />

      {/* Custom Delete Confirmation Modal */}
      {deleteTargetId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-xs">
          <div className="w-full max-w-sm bg-white rounded-2xl shadow-xl border p-6 text-center animate-in fade-in zoom-in-95 duration-100">
            <div className="h-12 w-12 bg-rose-50 text-rose-600 rounded-full flex items-center justify-center mx-auto text-xl mb-3">
              ⚠️
            </div>
            <h3 className="text-lg font-bold text-slate-900">Delete Notice?</h3>
            <p className="text-xs text-slate-500 mt-1 px-2">Are you sure you want to remove this notice? This action cannot be undone.</p>
            
            <div className="flex gap-2 mt-5">
              <button 
                onClick={() => setDeleteTargetId(null)}
                className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold py-2 rounded-xl text-xs transition"
              >
                No, Keep It
              </button>
              <button 
                onClick={executeCustomDelete}
                className="flex-1 bg-rose-600 hover:bg-rose-700 text-white font-bold py-2 rounded-xl text-xs transition shadow-sm"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-6 py-12">
        
        {/* Navbar with Bigger & Dynamic Premium Button */}
        <header className="flex items-center justify-between border-b border-slate-200 pb-6 mb-10">
          <div className="flex items-center gap-3">
            <span className="text-2xl">📌</span>
            <h1 className="text-2xl font-black tracking-tight text-slate-900">
              Notice Board
            </h1>
          </div>
          
          <button
            onClick={() => { setEditingNotice(null); setIsModalOpen(true); }}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-6 py-3 rounded-xl transition-all duration-200 active:scale-95 text-sm shadow-md shadow-indigo-600/10 hover:shadow-lg hover:shadow-indigo-600/20"
          >
            + Add New Notice
          </button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
          
          {/* Left Side Filter Column */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs lg:sticky lg:top-6">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">Categories</h2>
            <div className="flex flex-row lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
              {['ALL', 'GENERAL', 'EXAM', 'EVENT', 'ACADEMIC'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold text-left whitespace-nowrap transition-all w-full ${
                    activeCategory === cat 
                      ? 'bg-slate-900 text-white shadow-sm' 
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {cat === 'ALL' ? '🌐 All Notices' : cat}
                </button>
              ))}
            </div>
          </div>

          {/* Right Cards Board Column */}
          <div className="lg:col-span-3">
            {loading ? (
              <div className="text-center py-24 text-slate-400 text-xs font-semibold tracking-wide animate-pulse">
                🔄 Syncing live updates...
              </div>
            ) : filteredNotices.length === 0 ? (
              <div className="text-center py-20 bg-white border border-dashed border-slate-200 rounded-2xl p-8 max-w-sm mx-auto shadow-xs">
                <span className="text-3xl block mb-3">🍃</span>
                <h3 className="text-sm font-bold text-slate-700">No notices found</h3>
                <p className="text-xs text-slate-400 mt-1">There are no announcements listed under this segment right now.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredNotices.map((notice) => (
                  <NoticeCard
                    key={notice.id}
                    notice={notice}
                    onDeleteRequest={(id) => setDeleteTargetId(id)}
                    onEditClick={handleEditTrigger}
                  />
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}