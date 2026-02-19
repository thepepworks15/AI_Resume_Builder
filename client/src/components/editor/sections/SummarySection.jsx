import { useState } from 'react';
import { HiOutlineDocumentText, HiOutlineSparkles, HiOutlineChevronDown, HiOutlineChevronUp } from 'react-icons/hi';
import useResumeStore from '../../../store/resumeStore';
import GlassInput from '../../ui/GlassInput';
import GlassButton from '../../ui/GlassButton';

export default function SummarySection() {
  const [isOpen, setIsOpen] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const { activeResume, updateSummary } = useResumeStore();

  if (!activeResume) return null;

  const summary = activeResume.summary || '';

  const handleGenerateAI = async () => {
    setIsGenerating(true);
    try {
      // AI generation will be wired up separately
      // This is a placeholder for the AI integration
      await new Promise((resolve) => setTimeout(resolve, 1000));
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-3">
      {/* Section Header */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/[0.08] transition-all duration-200 group"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-white/[0.08]">
            <HiOutlineDocumentText className="w-5 h-5 text-white/80" />
          </div>
          <h3 className="text-sm font-semibold text-white/90">Professional Summary</h3>
        </div>
        {isOpen ? (
          <HiOutlineChevronUp className="w-4 h-4 text-white/40 group-hover:text-white/60 transition-colors" />
        ) : (
          <HiOutlineChevronDown className="w-4 h-4 text-white/40 group-hover:text-white/60 transition-colors" />
        )}
      </button>

      {/* Section Content */}
      {isOpen && (
        <div className="space-y-3 px-1">
          <GlassInput
            type="textarea"
            placeholder="Write a compelling professional summary that highlights your key achievements and career goals..."
            value={summary}
            onChange={(e) => updateSummary(e.target.value)}
            rows={5}
          />
          <div className="flex justify-end">
            <GlassButton
              variant="ghost"
              size="sm"
              onClick={handleGenerateAI}
              loading={isGenerating}
            >
              <HiOutlineSparkles className="w-4 h-4" />
              Generate with AI
            </GlassButton>
          </div>
          <p className="text-xs text-white/30">
            {summary.length} characters
          </p>
        </div>
      )}
    </div>
  );
}
