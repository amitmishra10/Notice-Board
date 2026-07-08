interface NoticeCardProps {
  notice: {
    id: number;
    title: string;
    body: string;
    category: string;
    priority: string;
    publishDate: string;
  };
  onDeleteClick: (id: number) => void;
  onEditClick: (notice: any) => void;
}

export default function NoticeCard({ notice, onDeleteClick, onEditClick }: NoticeCardProps) {
  const isUrgent = notice.priority === 'URGENT';
  const dateFormatted = new Date(notice.publishDate).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });

  return (
    <div className={`p-4 bg-white border rounded-xl shadow-sm relative ${isUrgent ? 'border-l-4 border-l-red-500' : 'border-slate-200'}`}>
      <div className="flex justify-between items-center mb-2">
        <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-700 uppercase border">
          {notice.category}
        </span>
        <span className="text-xs text-slate-400">{dateFormatted}</span>
      </div>
      <h3 className="text-base font-bold text-slate-900 mb-1">{notice.title}</h3>
      <p className="text-xs text-slate-600 mb-3 whitespace-pre-line">{notice.body}</p>
      
      <div className="flex justify-end gap-4 border-t pt-2 border-slate-100 text-xs">
        <button onClick={() => onEditClick(notice)} className="text-blue-600 font-medium hover:underline">
          ✏️ Edit
        </button>
        <button onClick={() => onDeleteClick(notice.id)} className="text-red-500 font-medium hover:underline">
          🗑️ Delete
        </button>
      </div>
    </div>
  );
}