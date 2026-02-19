import { HiOutlineCheck, HiOutlineRefresh, HiOutlineDownload, HiOutlineTemplate, HiOutlineSparkles } from 'react-icons/hi';
import useResumeStore from '../../store/resumeStore';
import useUiStore from '../../store/uiStore';
import GlassButton from '../ui/GlassButton';

export default function EditorToolbar() {
  const { activeResume, isSaving, hasUnsavedChanges, saveResume, setTitle } = useResumeStore();
  const { toggleAiPanel, toggleAtsPanel } = useUiStore();

  if (!activeResume) return null;

  return (
    <div className="flex items-center justify-between px-4 py-2.5 bg-white/3 backdrop-blur-lg border-b border-white/[0.08]">
      <div className="flex items-center gap-3">
        <input
          type="text"
          value={activeResume.title}
          onChange={(e) => setTitle(e.target.value)}
          className="bg-transparent text-white font-semibold text-sm border-none outline-none focus:ring-0 w-48"
          placeholder="Resume title..."
        />
        <span className="text-xs text-white/30">
          {isSaving ? (
            <span className="flex items-center gap-1"><HiOutlineRefresh className="w-3 h-3 animate-spin" /> Saving...</span>
          ) : hasUnsavedChanges ? (
            'Unsaved changes'
          ) : (
            <span className="flex items-center gap-1 text-emerald-400/60"><HiOutlineCheck className="w-3 h-3" /> Saved</span>
          )}
        </span>
      </div>
      <div className="flex items-center gap-2">
        <GlassButton variant="ghost" size="sm" onClick={toggleAiPanel}>
          <HiOutlineSparkles className="w-4 h-4" /> AI Assist
        </GlassButton>
        <GlassButton variant="ghost" size="sm" onClick={toggleAtsPanel}>
          ATS Score
        </GlassButton>
        <GlassButton variant="ghost" size="sm" onClick={() => saveResume()}>
          Save
        </GlassButton>
      </div>
    </div>
  );
}
