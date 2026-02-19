import { useState } from 'react';
import { HiOutlineChartBar, HiOutlineCheck, HiOutlineX, HiOutlineLightBulb } from 'react-icons/hi';
import useResumeStore from '../../store/resumeStore';
import useUiStore from '../../store/uiStore';
import { analyzeAts } from '../../utils/atsAnalyzer';
import GlassButton from '../ui/GlassButton';
import GlassInput from '../ui/GlassInput';

export default function AtsScorePanel() {
  const { showAtsPanel, toggleAtsPanel } = useUiStore();
  const activeResume = useResumeStore((s) => s.activeResume);
  const [jobDescription, setJobDescription] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const buildResumeContent = () => {
    if (!activeResume) return '';
    const parts = [];
    const pi = activeResume.personalInfo;
    if (pi?.fullName) parts.push(pi.fullName);
    if (pi?.title) parts.push(pi.title);
    if (activeResume.summary) parts.push(activeResume.summary);
    activeResume.experience?.forEach((exp) => {
      if (exp.position) parts.push(exp.position);
      if (exp.company) parts.push(exp.company);
      exp.bullets?.forEach((b) => { if (b) parts.push(b); });
    });
    activeResume.education?.forEach((edu) => {
      if (edu.degree) parts.push(edu.degree);
      if (edu.field) parts.push(edu.field);
      if (edu.institution) parts.push(edu.institution);
    });
    activeResume.skills?.forEach((cat) => {
      if (cat.category) parts.push(cat.category);
      if (cat.items?.length) parts.push(cat.items.join(', '));
    });
    activeResume.projects?.forEach((proj) => {
      if (proj.name) parts.push(proj.name);
      if (proj.description) parts.push(proj.description);
      if (proj.technologies?.length) parts.push(proj.technologies.join(', '));
      proj.bullets?.forEach((b) => { if (b) parts.push(b); });
    });
    return parts.filter(Boolean).join('\n');
  };

  const handleAnalyze = () => {
    if (!jobDescription.trim()) {
      setError('Please paste a job description first.');
      return;
    }
    setLoading(true);
    setError(null);
    setResult(null);

    // Use setTimeout to let the UI update before running analysis
    setTimeout(() => {
      try {
        const resumeContent = buildResumeContent();
        if (!resumeContent.trim()) {
          setError('Your resume appears empty. Add some content first.');
          setLoading(false);
          return;
        }
        const analysisResult = analyzeAts(resumeContent, jobDescription);
        setResult(analysisResult);
      } catch {
        setError('Failed to analyze ATS score. Please try again.');
      }
      setLoading(false);
    }, 100);
  };

  if (!showAtsPanel) return null;

  return (
    <div className="border-t border-white/10 bg-white/2 animate-fade-in">
      <div className="p-4 max-h-[400px] overflow-y-auto">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-white flex items-center gap-2">
            <HiOutlineChartBar className="w-4 h-4 text-indigo-400" />
            ATS Score Checker
          </h3>
          <button onClick={toggleAtsPanel} className="text-white/40 hover:text-white text-xs">
            Close
          </button>
        </div>

        <GlassInput
          type="textarea"
          rows={3}
          placeholder="Paste the target job description here..."
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
        />

        <GlassButton onClick={handleAnalyze} loading={loading} className="w-full mt-3" size="sm">
          Analyze ATS Score
        </GlassButton>

        {error && <p className="text-red-400 text-xs mt-2">{error}</p>}

        {result && (
          <div className="mt-4 space-y-3 animate-fade-in">
            {/* Score */}
            <div className="text-center">
              <div className="text-4xl font-bold bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
                {result.score || 0}
              </div>
              <p className="text-xs text-white/40">out of 100</p>
              <div className="w-full h-2 bg-white/10 rounded-full mt-2 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-500"
                  style={{ width: `${result.score || 0}%` }}
                />
              </div>
            </div>

            {/* Keywords */}
            <div className="grid grid-cols-2 gap-3">
              {result.matchedKeywords?.length > 0 && (
                <div>
                  <p className="text-xs font-medium text-emerald-400 mb-1 flex items-center gap-1">
                    <HiOutlineCheck className="w-3 h-3" /> Matched
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {result.matchedKeywords.map((kw, i) => (
                      <span key={i} className="text-[10px] px-1.5 py-0.5 bg-emerald-500/10 text-emerald-400 rounded">
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {result.missingKeywords?.length > 0 && (
                <div>
                  <p className="text-xs font-medium text-red-400 mb-1 flex items-center gap-1">
                    <HiOutlineX className="w-3 h-3" /> Missing
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {result.missingKeywords.map((kw, i) => (
                      <span key={i} className="text-[10px] px-1.5 py-0.5 bg-red-500/10 text-red-400 rounded">
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Suggestions */}
            {result.suggestions?.length > 0 && (
              <div>
                <p className="text-xs font-medium text-amber-400 mb-1.5 flex items-center gap-1">
                  <HiOutlineLightBulb className="w-3 h-3" /> Suggestions
                </p>
                <ul className="space-y-1">
                  {result.suggestions.map((s, i) => (
                    <li key={i} className="text-[11px] text-white/60 pl-3 relative">
                      <span className="absolute left-0 text-amber-500">›</span> {s}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
