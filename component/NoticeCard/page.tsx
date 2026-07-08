interface NoticeCardProps {
  notice: {
    id: number;
    title: string;
    body: string;
    category: string;
    priority: string;
    publishDate: string;
  };
  onDeleteRequest: (id: number) => void;
  onEditClick: (notice: any) => void;
}

export default function NoticeCard({ notice, onDeleteRequest, onEditClick }: NoticeCardProps) {
  const isUrgent = notice.priority === 'URGENT';
  const dateFormatted = new Date(notice.publishDate).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const getCategoryTheme = (cat: string) => {
    switch (cat) {
      case 'EXAM': return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'EVENT': return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'ACADEMIC': return 'bg-blue-50 text-blue-700 border-blue-200';
      default: return 'bg-slate-50 text-slate-600 border-slate-200';
    }
  };

  return (
    <div className={`bg-white border rounded-2xl p-6 shadow-sm flex flex-col justify-between min-h-[260px] transition-all duration-300 hover:shadow-xl hover:-translate-y-1 relative overflow-hidden ${
      isUrgent ? 'border-t-4 border-t-red-500 border-slate-200' : 'border-slate-200'
    }`}>
      
      <div>
        {/* Top Header info */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-1.5">
            <span className={`text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-lg border ${getCategoryTheme(notice.category)}`}>
              {notice.category}
            </span>
            {isUrgent && (
              <span className="text-[10px] font-extrabold tracking-wider uppercase px-2.5 py-1 rounded-lg bg-red-500 text-white animate-pulse">
                Urgent
              </span>
            )}
          </div>
          <span className="text-xs font-semibold text-slate-400">{dateFormatted}</span>
        </div>

        {/* Content Section */}
        <h3 className="text-lg font-extrabold text-slate-900 tracking-tight line-clamp-2 mb-2">
          {notice.title}
        </h3>
        <p className="text-sm text-slate-600 leading-relaxed line-clamp-4 whitespace-pre-line">
          {notice.body}
        </p>
      </div>

      {/* Modern Control Footer */}
      <div className="flex items-center justify-between border-t border-slate-100 pt-4 mt-4">
        <button 
          onClick={() => onEditClick(notice)}
          className="text-xs font-bold text-indigo-600 hover:bg-indigo-50 px-3 py-1.5 rounded-lg transition"
        >
          ✏️ Edit Details
        </button>
        <button 
          onClick={() => onDeleteRequest(notice.id)}
          className="text-xs font-bold text-slate-400 hover:text-red-500 hover:bg-rose-50 px-3 py-1.5 rounded-lg transition"
        >
          🗑️ Delete
        </button>
      </div>
    </div>
  );
}