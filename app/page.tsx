"use client"
import React, { useState } from 'react';
import NoticeCard from '../component/NoticeCard/page';
import NoticeForm from '../component/NoticeForm/page'; 

interface Notice {
  id: number;
  title: string;
  body: string;
  category: string;
  priority: string;
  publishDate: string;
}

export default function Home() {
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

  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddNotice = (title: string, body: string, category: string, priority: string) => {
    const newNotice: Notice = {
      id: Date.now(),
      title,
      body,
      category,
      priority,
      publishDate: new Date().toISOString().split('T')[0]
    };

    setNotices([newNotice, ...notices]);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans antialiased">
      <div className="max-w-7xl mx-auto px-4 py-10 sm:px-6 lg:px-8">
        
        {/* Top Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-6 border-b border-gray-200 mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Notice Board</h1>
            <p className="text-sm text-gray-500 mt-1">View current campus notices and announcements</p>
          </div>
          <div>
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

      <NoticeForm 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onAddNotice={handleAddNotice} 
      />

    </div>
  );
}