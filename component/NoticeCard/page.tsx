import React from 'react';
// import NoticeCard from '../component/NoticeCard/page';

// TypeScript ke liye Type/Interface define kiya
interface Notice {
  id: number;
  title: string;
  body: string;
  category: string;
  priority: string;
  publishDate: string;
}

interface NoticeCardProps {
  notice: Notice;
}

export default function NoticeCard({ notice }: NoticeCardProps) {
  const isUrgent = notice.priority === 'URGENT';
  
  return (
    <div className={`flex flex-col justify-between bg-white p-6 rounded-xl border shadow-sm transition-shadow hover:shadow-md
      ${isUrgent ? 'border-red-500 ring-1 ring-red-500/10' : 'border-gray-200'}`}
    >
      {/* Category & Urgent Badge */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs font-semibold text-gray-600 bg-gray-100 px-2.5 py-1 rounded uppercase tracking-wider">
          {notice.category}
        </span>
        {isUrgent && (
          <span className="inline-flex items-center gap-1.5 bg-red-50 text-red-700 text-xs font-bold px-2.5 py-1 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
            Urgent
          </span>
        )}
      </div>

      {/* Title & Body */}
      <div className="flex-1">
        <h3 className="text-lg font-bold text-gray-900 mb-2 tracking-tight">
          {notice.title}
        </h3>
        <p className="text-sm text-gray-600 leading-relaxed mb-6">
          {notice.body}
        </p>
      </div>

      {/* Footer Actions & Date */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-100 text-xs text-gray-500">
        <span>{notice.publishDate}</span>
        <div className="flex gap-4">
          <button className="text-blue-600 hover:text-blue-800 font-medium transition-colors">
            Edit
          </button>
          <button className="text-red-600 hover:text-red-800 font-medium transition-colors">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}