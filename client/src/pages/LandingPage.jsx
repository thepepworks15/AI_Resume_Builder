import { Link } from 'react-router-dom';
import { HiOutlineSparkles, HiOutlineTemplate, HiOutlineChartBar, HiOutlineDownload, HiOutlineLightningBolt, HiOutlineShieldCheck } from 'react-icons/hi';
import PageWrapper from '../components/layout/PageWrapper';
import Navbar from '../components/layout/Navbar';
import GlassCard from '../components/ui/GlassCard';
import GlassButton from '../components/ui/GlassButton';

const FEATURES = [
  { icon: HiOutlineSparkles, title: 'AI-Powered Writing', desc: 'Generate professional bullet points, summaries, and skill suggestions with OpenAI.' },
  { icon: HiOutlineTemplate, title: 'Premium Templates', desc: 'Choose from multiple professionally designed templates with live preview.' },
  { icon: HiOutlineChartBar, title: 'ATS Score Checker', desc: 'Optimize your resume for Applicant Tracking Systems with detailed analysis.' },
  { icon: HiOutlineDownload, title: 'PDF Export', desc: 'Download pixel-perfect PDF resumes ready for applications.' },
  { icon: HiOutlineLightningBolt, title: 'Drag & Drop Editor', desc: 'Reorder sections, customize content, and see changes live in real-time.' },
  { icon: HiOutlineShieldCheck, title: 'Auto-Save', desc: 'Never lose your work. Changes are saved automatically as you type.' },
];

export default function LandingPage() {
  return (
    <PageWrapper>
      <Navbar />

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32 text-center">
        <div className="animate-slide-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-6">
            <HiOutlineSparkles className="w-4 h-4 text-indigo-400" />
            <span className="text-sm text-white/70">Powered by AI</span>
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight">
            Build Your Perfect
            <br />
            <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
              Resume with AI
            </span>
          </h1>
          <p className="mt-6 text-lg text-white/50 max-w-2xl mx-auto leading-relaxed">
            Create professional, ATS-optimized resumes in minutes. Our AI generates tailored content,
            suggests improvements, and helps you stand out from the competition.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register">
              <GlassButton size="lg">
                <HiOutlineSparkles className="w-5 h-5" />
                Start Building for Free
              </GlassButton>
            </Link>
            <Link to="/templates">
              <GlassButton variant="secondary" size="lg">
                View Templates
              </GlassButton>
            </Link>
          </div>
        </div>

        {/* Floating preview mockup */}
        <div className="mt-20 relative max-w-4xl mx-auto animate-fade-in">
          <div className="glass-strong p-2 rounded-2xl shadow-2xl shadow-indigo-500/10">
            <div className="bg-slate-900/80 rounded-xl overflow-hidden">
              {/* Fake editor UI */}
              <div className="flex items-center gap-2 px-4 py-2 border-b border-white/10">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/50" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                  <div className="w-3 h-3 rounded-full bg-green-500/50" />
                </div>
                <span className="text-xs text-white/30 ml-2">ResumeAI Editor</span>
              </div>
              <div className="flex">
                <div className="w-1/2 p-6 border-r border-white/10">
                  <div className="space-y-3">
                    <div className="h-3 w-32 bg-indigo-500/20 rounded" />
                    <div className="h-2 w-full bg-white/5 rounded" />
                    <div className="h-2 w-3/4 bg-white/5 rounded" />
                    <div className="h-8 w-full bg-white/3 border border-white/10 rounded-lg mt-4" />
                    <div className="h-8 w-full bg-white/3 border border-white/10 rounded-lg" />
                    <div className="h-3 w-24 bg-indigo-500/20 rounded mt-4" />
                    <div className="h-8 w-full bg-white/3 border border-white/10 rounded-lg" />
                  </div>
                </div>
                <div className="w-1/2 p-6 flex justify-center">
                  <div className="w-48 bg-white rounded shadow-lg p-4">
                    <div className="h-3 w-20 bg-blue-600 rounded mb-2" />
                    <div className="h-1.5 w-full bg-gray-200 rounded mb-1" />
                    <div className="h-1.5 w-3/4 bg-gray-200 rounded mb-3" />
                    <div className="h-1.5 w-12 bg-blue-200 rounded mb-1.5" />
                    <div className="space-y-0.5">
                      {[...Array(4)].map((_, i) => (
                        <div key={i} className="h-1 w-full bg-gray-100 rounded" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32">
        <h2 className="text-3xl font-bold text-white text-center mb-4">Everything You Need</h2>
        <p className="text-white/40 text-center mb-12 max-w-lg mx-auto">
          Powerful features to help you create standout resumes that get interviews.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((f, i) => (
            <GlassCard key={i} className="p-6 animate-slide-up" style={{ animationDelay: `${i * 100}ms` }}>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500/20 to-violet-500/20 border border-indigo-500/20 flex items-center justify-center mb-4">
                <f.icon className="w-5 h-5 text-indigo-400" />
              </div>
              <h3 className="text-white font-semibold mb-1.5">{f.title}</h3>
              <p className="text-white/40 text-sm leading-relaxed">{f.desc}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-3xl mx-auto px-4 pb-32 text-center">
        <GlassCard className="p-10">
          <h2 className="text-3xl font-bold text-white mb-3">Ready to Build Your Resume?</h2>
          <p className="text-white/50 mb-6">Join thousands of professionals who've landed their dream job.</p>
          <Link to="/register">
            <GlassButton size="lg">Get Started Free</GlassButton>
          </Link>
        </GlassCard>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 text-center">
        <p className="text-white/30 text-sm">
          &copy; {new Date().getFullYear()} ResumeAI. Built with React, Node.js, and OpenAI.
        </p>
      </footer>
    </PageWrapper>
  );
}
