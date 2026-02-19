import { useState } from 'react';
import { HiX, HiOutlineSparkles, HiOutlineLightBulb, HiOutlinePencilAlt } from 'react-icons/hi';
import useUiStore from '../../../store/uiStore';
import useResumeStore from '../../../store/resumeStore';
import { generateSummary, suggestSkills, improveContent } from '../../../api/ai.api';
import { generateFallbackSummary, suggestFallbackSkills, improveFallbackContent } from '../../../utils/aiFallback';
import GlassButton from '../../ui/GlassButton';
import GlassInput from '../../ui/GlassInput';

export default function AiAssistantPanel() {
  const { aiPanelOpen, toggleAiPanel } = useUiStore();
  const activeResume = useResumeStore((s) => s.activeResume);
  const updateSummary = useResumeStore((s) => s.updateSummary);
  const [tab, setTab] = useState('summary');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [textInput, setTextInput] = useState('');
  const [usedFallback, setUsedFallback] = useState(false);

  const handleGenerateSummary = async () => {
    setLoading(true);
    setError(null);
    setUsedFallback(false);
    try {
      const expText = activeResume?.experience?.map((e) => `${e.position} at ${e.company}`).join(', ') || '';
      const skillsText = activeResume?.skills?.flatMap((s) => s.items).join(', ') || '';
      const payload = {
        experience: expText,
        skills: skillsText,
        targetRole: activeResume?.targetJobTitle || '',
      };

      try {
        const { data } = await generateSummary(payload);
        setResult(data.summary);
      } catch {
        // Server unavailable — use client-side fallback
        const fallback = generateFallbackSummary(payload);
        setResult(fallback);
        setUsedFallback(true);
      }
    } catch (err) {
      setError('Failed to generate summary. Please try again.');
    }
    setLoading(false);
  };

  const handleSuggestSkills = async () => {
    setLoading(true);
    setError(null);
    setUsedFallback(false);
    try {
      const payload = {
        jobTitle: activeResume?.targetJobTitle || activeResume?.experience?.[0]?.position || 'Software Engineer',
        industry: activeResume?.targetIndustry || 'Technology',
      };

      try {
        const { data } = await suggestSkills(payload);
        setResult(data);
      } catch {
        const fallback = suggestFallbackSkills(payload);
        setResult(fallback);
        setUsedFallback(true);
      }
    } catch (err) {
      setError('Failed to suggest skills. Please try again.');
    }
    setLoading(false);
  };

  const handleImproveContent = async () => {
    if (!textInput.trim()) return;
    setLoading(true);
    setError(null);
    setUsedFallback(false);
    try {
      const payload = { content: textInput };

      try {
        const { data } = await improveContent(payload);
        setResult(data.improved);
      } catch {
        const fallback = improveFallbackContent(payload);
        setResult(fallback);
        setUsedFallback(true);
      }
    } catch (err) {
      setError('Failed to improve content. Please try again.');
    }
    setLoading(false);
  };

  const applyResult = () => {
    if (tab === 'summary' && typeof result === 'string') {
      updateSummary(result);
      setResult(null);
    }
  };

  const tabs = [
    { id: 'summary', label: 'Summary', icon: HiOutlineSparkles },
    { id: 'skills', label: 'Skills', icon: HiOutlineLightBulb },
    { id: 'improve', label: 'Improve', icon: HiOutlinePencilAlt },
  ];

  return (
    <>
      {/* Backdrop */}
      {aiPanelOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={toggleAiPanel}
        />
      )}

      {/* Panel */}
      <div
        className={`fixed right-0 top-0 h-full w-96 z-50 bg-slate-900/95 backdrop-blur-2xl border-l border-white/10 shadow-2xl flex flex-col transition-transform duration-300 ease-in-out ${
          aiPanelOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <h3 className="text-white font-semibold flex items-center gap-2">
            <HiOutlineSparkles className="w-5 h-5 text-indigo-400" />
            AI Assistant
          </h3>
          <button onClick={toggleAiPanel} className="text-white/40 hover:text-white">
            <HiX className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-white/10">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => { setTab(t.id); setResult(null); setError(null); setUsedFallback(false); }}
              className={`flex-1 flex items-center justify-center gap-1.5 py-3 text-xs font-medium transition-colors ${
                tab === t.id ? 'text-indigo-400 border-b-2 border-indigo-400' : 'text-white/40 hover:text-white/70'
              }`}
            >
              <t.icon className="w-4 h-4" />
              {t.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 p-5 overflow-y-auto space-y-4">
          {error && (
            <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-xs">{error}</div>
          )}

          {usedFallback && (
            <div className="p-2 bg-amber-500/10 border border-amber-500/20 rounded-lg text-amber-400 text-[10px]">
              Using offline suggestions (OpenAI unavailable)
            </div>
          )}

          {tab === 'summary' && (
            <>
              <p className="text-white/50 text-xs">Generate a professional summary based on your experience and skills.</p>
              <GlassButton onClick={handleGenerateSummary} loading={loading} className="w-full">
                <HiOutlineSparkles className="w-4 h-4" /> Generate Summary
              </GlassButton>
              {typeof result === 'string' && (
                <div className="space-y-2">
                  <div className="p-3 bg-white/5 rounded-xl text-white/80 text-xs leading-relaxed">{result}</div>
                  <GlassButton size="sm" onClick={applyResult} className="w-full">Apply to Resume</GlassButton>
                </div>
              )}
            </>
          )}

          {tab === 'skills' && (
            <>
              <p className="text-white/50 text-xs">Get skill suggestions based on your target role.</p>
              <GlassButton onClick={handleSuggestSkills} loading={loading} className="w-full">
                <HiOutlineLightBulb className="w-4 h-4" /> Suggest Skills
              </GlassButton>
              {result && typeof result === 'object' && !Array.isArray(result) && (
                <div className="space-y-3">
                  {Object.entries(result).filter(([k]) => k !== 'success').map(([category, skillsList]) => (
                    <div key={category}>
                      <h4 className="text-white/70 text-xs font-semibold mb-1">{category}</h4>
                      <div className="flex flex-wrap gap-1.5">
                        {(Array.isArray(skillsList) ? skillsList : []).map((skill, i) => (
                          <span key={i} className="text-[10px] px-2 py-1 bg-indigo-500/15 text-indigo-300 rounded-lg border border-indigo-500/20">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {tab === 'improve' && (
            <>
              <p className="text-white/50 text-xs">Paste any resume text to improve it with AI.</p>
              <GlassInput
                type="textarea"
                rows={4}
                placeholder="Paste text to improve..."
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
              />
              <GlassButton onClick={handleImproveContent} loading={loading} className="w-full">
                <HiOutlinePencilAlt className="w-4 h-4" /> Improve Text
              </GlassButton>
              {typeof result === 'string' && (
                <div className="p-3 bg-white/5 rounded-xl text-white/80 text-xs leading-relaxed">{result}</div>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
}
