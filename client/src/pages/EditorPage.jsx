import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { HiOutlineRefresh, HiOutlineArrowLeft } from 'react-icons/hi';
import useResumeStore from '../store/resumeStore';
import useUiStore from '../store/uiStore';
import useAutoSave from '../hooks/useAutoSave';
import Navbar from '../components/layout/Navbar';
import EditorToolbar from '../components/editor/EditorToolbar';
import SectionList from '../components/editor/SectionList';
import ResumePreview from '../components/preview/ResumePreview';
import AiAssistantPanel from '../components/editor/ai/AiAssistantPanel';
import AtsScorePanel from '../components/ats/AtsScorePanel';
import MockCheckoutModal from '../components/payment/MockCheckoutModal';
import GlassButton from '../components/ui/GlassButton';

export default function EditorPage() {
  const { id } = useParams();
  const { activeResume, isLoadingResume, resumeError, fetchResume, clearActiveResume } = useResumeStore();
  const mobileTab = useUiStore((s) => s.mobileTab);
  const setMobileTab = useUiStore((s) => s.setMobileTab);

  useAutoSave(3000);

  useEffect(() => {
    if (id) fetchResume(id);
    return () => clearActiveResume();
  }, [id]);

  if (isLoadingResume) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-white/40 text-sm">Loading editor...</p>
        </div>
      </div>
    );
  }

  if (resumeError || !activeResume) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center">
        <div className="text-center max-w-md px-4">
          <p className="text-red-400 text-sm mb-4">
            {resumeError || 'Resume not found.'}
          </p>
          <div className="flex items-center justify-center gap-3">
            <GlassButton size="sm" onClick={() => fetchResume(id)}>
              <HiOutlineRefresh className="w-4 h-4" /> Retry
            </GlassButton>
            <Link to="/dashboard">
              <GlassButton variant="ghost" size="sm">
                <HiOutlineArrowLeft className="w-4 h-4" /> Back to Dashboard
              </GlassButton>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col gradient-bg overflow-hidden">
      <Navbar />
      <EditorToolbar />

      {/* Mobile tabs */}
      <div className="flex lg:hidden border-b border-white/10">
        <button
          onClick={() => setMobileTab('editor')}
          className={`flex-1 py-2.5 text-sm font-medium text-center transition-colors ${
            mobileTab === 'editor' ? 'text-indigo-400 border-b-2 border-indigo-400' : 'text-white/40'
          }`}
        >
          Editor
        </button>
        <button
          onClick={() => setMobileTab('preview')}
          className={`flex-1 py-2.5 text-sm font-medium text-center transition-colors ${
            mobileTab === 'preview' ? 'text-indigo-400 border-b-2 border-indigo-400' : 'text-white/40'
          }`}
        >
          Preview
        </button>
      </div>

      {/* Main content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Editor pane */}
        <div className={`w-full lg:w-1/2 xl:w-[45%] overflow-y-auto border-r border-white/5 ${
          mobileTab !== 'editor' ? 'hidden lg:block' : ''
        }`}>
          <div className="p-4 space-y-1">
            <SectionList />
          </div>
          <AtsScorePanel />
        </div>

        {/* Preview pane */}
        <div className={`w-full lg:w-1/2 xl:w-[55%] bg-white/2 ${
          mobileTab !== 'preview' ? 'hidden lg:block' : ''
        }`}>
          <ResumePreview />
        </div>
      </div>

      {/* Overlays */}
      <AiAssistantPanel />
      <MockCheckoutModal />
    </div>
  );
}
