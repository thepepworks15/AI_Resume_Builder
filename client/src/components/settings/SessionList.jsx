import { useEffect } from 'react';
import {
  HiOutlineDesktopComputer,
  HiOutlineDeviceMobile,
  HiOutlineGlobeAlt,
  HiOutlineTrash,
  HiOutlineShieldCheck,
} from 'react-icons/hi';
import toast from 'react-hot-toast';
import GlassCard from '../ui/GlassCard';
import GlassButton from '../ui/GlassButton';
import useSessionStore from '../../store/sessionStore';

const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

const formatRelativeTime = (dateStr) => {
  const diffMs = Date.now() - new Date(dateStr).getTime();
  const diffMin = Math.floor(diffMs / 60000);
  if (diffMin < 1) return 'Just now';
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDay = Math.floor(diffHr / 24);
  return `${diffDay}d ago`;
};

const getDeviceIcon = (os) => {
  if (['iOS', 'Android'].includes(os)) {
    return <HiOutlineDeviceMobile className="w-8 h-8 text-indigo-400" />;
  }
  return <HiOutlineDesktopComputer className="w-8 h-8 text-indigo-400" />;
};

export default function SessionList() {
  const { sessions, isLoading, isRevoking, fetchSessions, revokeSession, revokeAllOther } =
    useSessionStore();

  useEffect(() => {
    fetchSessions();
  }, []);

  const handleRevoke = async (id) => {
    try {
      await revokeSession(id);
      toast.success('Session revoked.');
    } catch {
      toast.error('Failed to revoke session.');
    }
  };

  const handleRevokeAll = async () => {
    try {
      await revokeAllOther();
      toast.success('All other sessions revoked.');
    } catch {
      toast.error('Failed to revoke sessions.');
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const otherSessions = sessions.filter((s) => !s.isCurrent);

  return (
    <div className="space-y-4">
      {/* Revoke all button */}
      {otherSessions.length > 0 && (
        <div className="flex justify-end mb-2">
          <GlassButton
            variant="danger"
            size="sm"
            onClick={handleRevokeAll}
            loading={isRevoking}
          >
            <HiOutlineTrash className="w-4 h-4" />
            Revoke All Other Sessions
          </GlassButton>
        </div>
      )}

      {sessions.map((session) => (
        <GlassCard key={session._id} className="p-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4 min-w-0">
              <div className="shrink-0">
                {getDeviceIcon(session.os)}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-white font-medium text-sm truncate">
                    {session.device}
                  </span>
                  {session.isCurrent && (
                    <span className="shrink-0 text-xs bg-green-500/20 text-green-400 border border-green-500/30 px-2 py-0.5 rounded-full">
                      This device
                    </span>
                  )}
                </div>
                <div className="text-white/40 text-xs mt-1 flex items-center gap-3 flex-wrap">
                  <span className="flex items-center gap-1">
                    <HiOutlineGlobeAlt className="w-3.5 h-3.5 shrink-0" />
                    {session.ip}
                  </span>
                  <span>Signed in {formatDate(session.createdAt)}</span>
                </div>
                <div className="text-white/30 text-xs mt-0.5">
                  Last active {formatRelativeTime(session.lastActiveAt)}
                </div>
              </div>
            </div>

            {!session.isCurrent && (
              <div className="shrink-0">
                <GlassButton
                  variant="danger"
                  size="sm"
                  onClick={() => handleRevoke(session._id)}
                  loading={isRevoking}
                >
                  Revoke
                </GlassButton>
              </div>
            )}
          </div>
        </GlassCard>
      ))}

      {sessions.length === 0 && (
        <GlassCard className="p-8 text-center">
          <HiOutlineShieldCheck className="w-10 h-10 text-white/20 mx-auto mb-2" />
          <p className="text-white/40 text-sm">No active sessions found.</p>
        </GlassCard>
      )}
    </div>
  );
}
