import { useNavigate } from 'react-router-dom';
import { HiOutlinePencil, HiOutlineTrash, HiOutlineDuplicate } from 'react-icons/hi';
import GlassCard from '../ui/GlassCard';
import useResumeStore from '../../store/resumeStore';

export default function ResumeCard({ resume }) {
  const navigate = useNavigate();
  const { deleteResume, duplicateResume } = useResumeStore();

  const handleDelete = async (e) => {
    e.stopPropagation();
    if (window.confirm('Delete this resume?')) {
      await deleteResume(resume._id);
    }
  };

  const handleDuplicate = async (e) => {
    e.stopPropagation();
    await duplicateResume(resume._id);
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short', day: 'numeric', year: 'numeric',
    });
  };

  return (
    <GlassCard
      hover
      className="p-5 group"
      onClick={() => navigate(`/editor/${resume._id}`)}
    >
      {/* Template preview placeholder */}
      <div className="aspect-[8.5/11] rounded-xl bg-white/5 border border-white/10 mb-4 flex items-center justify-center overflow-hidden">
        <div className="text-center p-4">
          <div className="w-12 h-1 bg-indigo-500/50 rounded mx-auto mb-2" />
          <div className="w-20 h-1 bg-white/20 rounded mx-auto mb-1.5" />
          <div className="w-16 h-1 bg-white/15 rounded mx-auto mb-1.5" />
          <div className="w-24 h-1 bg-white/10 rounded mx-auto mb-3" />
          <div className="space-y-1">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="w-full h-0.5 bg-white/7 rounded" />
            ))}
          </div>
        </div>
      </div>

      {/* Info */}
      <h3 className="text-white font-semibold text-sm truncate">{resume.title}</h3>
      <p className="text-white/40 text-xs mt-1">{formatDate(resume.lastEditedAt || resume.updatedAt)}</p>

      {resume.atsScore !== null && resume.atsScore !== undefined && (
        <div className="mt-2 flex items-center gap-2">
          <div className="h-1.5 flex-1 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"
              style={{ width: `${resume.atsScore}%` }}
            />
          </div>
          <span className="text-xs text-white/50">{resume.atsScore}%</span>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-1 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={(e) => { e.stopPropagation(); navigate(`/editor/${resume._id}`); }}
          className="flex-1 flex items-center justify-center gap-1 text-xs text-white/60 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg py-1.5 transition-colors"
        >
          <HiOutlinePencil className="w-3.5 h-3.5" /> Edit
        </button>
        <button
          onClick={handleDuplicate}
          className="flex-1 flex items-center justify-center gap-1 text-xs text-white/60 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg py-1.5 transition-colors"
        >
          <HiOutlineDuplicate className="w-3.5 h-3.5" /> Copy
        </button>
        <button
          onClick={handleDelete}
          className="flex items-center justify-center text-xs text-white/60 hover:text-red-400 bg-white/5 hover:bg-red-500/10 rounded-lg py-1.5 px-2 transition-colors"
        >
          <HiOutlineTrash className="w-3.5 h-3.5" />
        </button>
      </div>
    </GlassCard>
  );
}
