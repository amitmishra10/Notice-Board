import React, { useState } from 'react';


interface NoticeFormProps {
  isOpen: boolean;
  onClose: () => void;
  onAddNotice: (title: string, body: string, category: string, priority: string) => void;
}

export default function NoticeForm({ isOpen, onClose, onAddNotice }: NoticeFormProps) {
  // Form Inputs State
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [category, setCategory] = useState('GENERAL');
  const [priority, setPriority] = useState('NORMAL');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !body.trim()) {
      alert("Please fill all fields");
      return;
    }

    onAddNotice(title, body, category, priority);

    setTitle('');
    setBody('');
    setCategory('GENERAL');
    setPriority('NORMAL');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl border border-gray-100 max-w-md w-full p-6 relative animate-fadeIn">
        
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

          {/* Dropdowns Row */}
          <div className="grid grid-cols-2 gap-4">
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
              onClick={onClose}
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
  );
}