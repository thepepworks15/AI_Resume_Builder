import { HiOutlineCog, HiOutlineShieldCheck } from 'react-icons/hi';
import PageWrapper from '../components/layout/PageWrapper';
import Navbar from '../components/layout/Navbar';
import SessionList from '../components/settings/SessionList';

export default function SettingsPage() {
  return (
    <PageWrapper>
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8 animate-slide-up">
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <HiOutlineCog className="w-6 h-6" />
            Settings
          </h1>
          <p className="text-white/40 text-sm mt-1">
            Manage your account and active sessions.
          </p>
        </div>

        {/* Sessions section */}
        <div className="animate-slide-up" style={{ animationDelay: '100ms' }}>
          <div className="flex items-center gap-2 mb-4">
            <HiOutlineShieldCheck className="w-5 h-5 text-indigo-400" />
            <h2 className="text-lg font-semibold text-white">Active Sessions</h2>
          </div>
          <p className="text-white/40 text-sm mb-6">
            These are the devices currently logged into your account. Revoke any session you don't recognize.
          </p>
          <SessionList />
        </div>
      </div>
    </PageWrapper>
  );
}
