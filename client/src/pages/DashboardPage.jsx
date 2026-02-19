import { HiOutlineSparkles } from 'react-icons/hi';
import PageWrapper from '../components/layout/PageWrapper';
import Navbar from '../components/layout/Navbar';
import ResumeList from '../components/dashboard/ResumeList';
import useAuthStore from '../store/authStore';

export default function DashboardPage() {
  const user = useAuthStore((s) => s.user);

  return (
    <PageWrapper>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8 animate-slide-up">
          <h1 className="text-2xl font-bold text-white">
            Welcome back, {user?.name?.split(' ')[0] || 'there'}
          </h1>
          <p className="text-white/40 text-sm mt-1">Manage your resumes and create new ones.</p>
        </div>
        <ResumeList />
      </div>
    </PageWrapper>
  );
}
