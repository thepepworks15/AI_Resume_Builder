import { Link, useNavigate } from 'react-router-dom';
import { HiOutlineDocumentText, HiOutlineLogout, HiOutlineCog, HiOutlineSparkles } from 'react-icons/hi';
import useAuthStore from '../../store/authStore';
import GlassButton from '../ui/GlassButton';

export default function Navbar() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-40 bg-white/3 backdrop-blur-xl border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to={user ? '/dashboard' : '/'} className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:shadow-indigo-500/40 transition-shadow">
              <HiOutlineDocumentText className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent">
              ResumeAI
            </span>
          </Link>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {user ? (
              <>
                <Link
                  to="/dashboard"
                  className="text-sm text-white/60 hover:text-white transition-colors px-3 py-2"
                >
                  Dashboard
                </Link>
                <Link
                  to="/templates"
                  className="text-sm text-white/60 hover:text-white transition-colors px-3 py-2"
                >
                  Templates
                </Link>
                <div className="flex items-center gap-2 ml-2 pl-4 border-l border-white/10">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-xs font-semibold text-white">
                    {user.name?.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-sm text-white/70 hidden sm:block">{user.name}</span>
                  <Link
                    to="/settings"
                    className="text-white/40 hover:text-white/80 transition-colors ml-1"
                    title="Settings"
                  >
                    <HiOutlineCog className="w-5 h-5" />
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="text-white/40 hover:text-white/80 transition-colors"
                    title="Logout"
                  >
                    <HiOutlineLogout className="w-5 h-5" />
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link to="/login">
                  <GlassButton variant="ghost" size="sm">Log in</GlassButton>
                </Link>
                <Link to="/register">
                  <GlassButton size="sm">
                    <HiOutlineSparkles className="w-4 h-4" />
                    Get Started
                  </GlassButton>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
