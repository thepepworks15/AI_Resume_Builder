import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { HiOutlinePlus, HiOutlineSparkles } from 'react-icons/hi';
import useResumeStore from '../../store/resumeStore';
import GlassCard from '../ui/GlassCard';
import ResumeCard from './ResumeCard';

export default function ResumeList() {
  const { resumes, isLoadingList, fetchResumes, createResume } = useResumeStore();
  const navigate = useNavigate();

  useEffect(() => {
    fetchResumes();
  }, []);

  const handleCreate = async () => {
    const resume = await createResume('modern');
    navigate(`/editor/${resume._id}`);
  };

  if (isLoadingList) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="glass aspect-[3/4] rounded-2xl animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      {/* Create new */}
      <GlassCard
        hover
        className="aspect-[3/4] flex flex-col items-center justify-center gap-3 cursor-pointer border-dashed border-white/15"
        onClick={handleCreate}
      >
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-violet-500/20 border border-indigo-500/30 flex items-center justify-center">
          <HiOutlinePlus className="w-7 h-7 text-indigo-400" />
        </div>
        <div className="text-center">
          <p className="text-white font-semibold text-sm">New Resume</p>
          <p className="text-white/40 text-xs mt-0.5">Start from scratch</p>
        </div>
      </GlassCard>

      {resumes.map((resume) => (
        <ResumeCard key={resume._id} resume={resume} />
      ))}
    </div>
  );
}
