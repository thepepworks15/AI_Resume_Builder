import { HiOutlineLockClosed, HiOutlineCheck } from 'react-icons/hi';
import GlassCard from '../ui/GlassCard';
import GlassButton from '../ui/GlassButton';
import useResumeStore from '../../store/resumeStore';
import useAuthStore from '../../store/authStore';
import usePaymentStore from '../../store/paymentStore';

const TEMPLATES = [
  {
    id: 'modern',
    name: 'Modern',
    description: 'Clean two-column layout with accent colors',
    category: 'free',
    color: 'from-blue-500 to-indigo-600',
  },
  {
    id: 'classic',
    name: 'Classic',
    description: 'Traditional format trusted by recruiters',
    category: 'free',
    color: 'from-gray-500 to-gray-700',
  },
  {
    id: 'creative',
    name: 'Creative',
    description: 'Bold sidebar layout for creative roles',
    category: 'free',
    color: 'from-pink-500 to-amber-500',
  },
  {
    id: 'executive',
    name: 'Executive',
    description: 'Elegant premium design for senior roles',
    category: 'premium',
    color: 'from-amber-600 to-slate-800',
  },
];

export default function TemplateGallery({ onSelect, currentTemplate }) {
  const user = useAuthStore((s) => s.user);
  const { openCheckout } = usePaymentStore();
  const isPremium = user?.subscription?.plan !== 'free';

  const handleSelect = (template) => {
    if (template.category === 'premium' && !isPremium) {
      openCheckout('pro');
      return;
    }
    onSelect?.(template.id);
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {TEMPLATES.map((t) => {
        const isLocked = t.category === 'premium' && !isPremium;
        const isActive = currentTemplate === t.id;

        return (
          <GlassCard
            key={t.id}
            hover
            className={`p-4 relative overflow-hidden ${isActive ? 'border-indigo-500/50 bg-indigo-500/10' : ''}`}
            onClick={() => handleSelect(t)}
          >
            {/* Preview */}
            <div className={`aspect-[8.5/11] rounded-xl bg-gradient-to-br ${t.color} mb-3 flex items-center justify-center relative`}>
              <div className="text-center text-white/80">
                <div className="w-16 h-0.5 bg-white/40 mx-auto mb-2" />
                <div className="space-y-1">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="w-20 h-0.5 bg-white/20 mx-auto" />
                  ))}
                </div>
              </div>
              {isLocked && (
                <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center">
                  <div className="text-center">
                    <HiOutlineLockClosed className="w-6 h-6 text-white mx-auto" />
                    <span className="text-xs text-white font-medium mt-1 block">Premium</span>
                  </div>
                </div>
              )}
              {isActive && (
                <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-indigo-500 flex items-center justify-center">
                  <HiOutlineCheck className="w-4 h-4 text-white" />
                </div>
              )}
            </div>

            <h3 className="text-white font-semibold text-sm">{t.name}</h3>
            <p className="text-white/40 text-xs mt-0.5">{t.description}</p>
          </GlassCard>
        );
      })}
    </div>
  );
}
