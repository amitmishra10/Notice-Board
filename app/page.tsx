"use client"

import React, { useState } from 'react';
import NoticeCard from '../component/NoticeCard/page';

// Notice ke liye interface define kiya
interface Notice {
  id: number;
  title: string;
  body: string;
  category: string;
  priority: string;
  publishDate: string;
}

export default function Home() {
  // 1. Notices State (Taki naya card add ho sake)
  const [notices, setNotices] = useState<Notice[]>([
    {
      id: 1,
      title: "Urgent Exam Schedule Update",
      body: "The final semester exams have been rescheduled. Please check the updated datasheet on the portal immediately.",
      category: "EXAM",
      priority: "URGENT",
      publishDate: "2026-07-08"
    }
  ]);

  // 2. Modal Open/Close State
  const [isModalOpen, setIsModalOpen] = useState(false);

  // 3. Form Inputs State
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [category, setCategory] = useState('GENERAL');
  const [priority, setPriority] = useState('NORMAL');

  // 4. Form Submit Handler
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Basic Validation
    if (!title.trim() || !body.trim()) {
      alert("Please fill all fields");
      return;
    }

    // Naya Notice Object create kiya
    const newNotice: Notice = {
      id: Date.now(), // Unique ID ke liye
      title,
      body,
      category,
      priority,
      publishDate: new Date().toISOString().split('T')[0] // Aaj ki date YYYY-MM-DD format mein
    };

    // State Update (Naya notice list mein sabse upar add hoga)
    // Assignment ka rule hai: Urgent notices top par aane chahiye, abhi hum simple push kar rahe hain, database integration par sorting laga denge
    setNotices([newNotice, ...notices]);

    // Form reset aur modal close
    setTitle('');
    setBody('');
    setCategory('GENERAL');
    setPriority('NORMAL');
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans antialiased relative">
      <div className="max-w-7xl mx-auto px-4 py-10 sm:px-6 lg:px-8">
        
        {/* Top Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-6 border-b border-gray-200 mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Notice Board</h1>
            <p className="text-sm text-gray-500 mt-1">View current campus notices and announcements</p>
          </div>
          <div>
            {/* Click karne par modal open hoga */}
            <button 
              onClick={() => setIsModalOpen(true)}
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm px-5 py-2.5 rounded-lg shadow-sm transition-colors"
            >
              Add Notice
            </button>
          </div>
        </div>

        {/* Notice Grid */}
        {notices.length === 0 ? (
          <div className="text-center py-12 text-gray-500 bg-white rounded-xl border p-6 shadow-sm">
            No notices available. Click "Add Notice" to create one.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {notices.map((notice) => (
              <NoticeCard key={notice.id} notice={notice} />
            ))}
          </div>
        )}
      </div>

      {/* ================= POPUP MODAL CODE ================= */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white rounded-xl shadow-xl border border-gray-100 max-w-md w-full p-6 relative">
            
            <h2 className="text-xl font-bold text-gray-900 mb-4">Create New Notice</h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Title Input */}
              <div>
                <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Notice Title</label>
                <input 
                  type="text"
                  maxLength={100}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Exam Schedule Revised"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-gray-900"
                  required
                />
              </div>

              {/* Body Input */}
              <div>
                <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Notice Content</label>
                <textarea 
                  rows={4}
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  placeholder="Write the detailed notice description here..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-gray-900"
                  required
                ></textarea>
              </div>

              {/* Dropdowns row */}
              <div className="grid grid-cols-2 gap-4">
                {/* Category Dropdown */}
                <div>
                  <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Category</label>
                  <select 
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-gray-900"
                  >
                    <option value="GENERAL">General</option>
                    <option value="EXAM">Exam</option>
                    <option value="EVENT">Event</option>
                  </select>
                </div>

                {/* Priority Dropdown */}
                <div>
                  <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Priority</label>
                  <select 
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-gray-900"
                  >
                    <option value="NORMAL">Normal</option>
                    <option value="URGENT">Urgent</option>
                  </select>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100 mt-6">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm transition-colors"
                >
                  Submit Notice
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
    </div>
  );
}