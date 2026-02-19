import { HiOutlineCheck, HiOutlineSparkles } from 'react-icons/hi';
import GlassCard from '../ui/GlassCard';
import GlassButton from '../ui/GlassButton';

export default function PricingCard({ plan, current, onSelect }) {
  const plans = {
    free: {
      name: 'Free',
      price: '$0',
      period: 'forever',
      features: ['3 Resume Templates', 'Basic Editor', 'PDF Export', '5 AI Generations/day'],
    },
    pro: {
      name: 'Pro',
      price: '$9',
      period: '/month',
      features: ['All Free Features', 'All Templates Unlocked', 'Unlimited AI Generations', 'ATS Score Checker', 'Priority Support'],
      popular: true,
    },
    premium: {
      name: 'Premium',
      price: '$19',
      period: '/month',
      features: ['All Pro Features', 'Custom Templates', 'Team Collaboration', 'API Access', 'White-label Export', 'Dedicated Support'],
    },
  };

  const p = plans[plan];
  const isCurrentPlan = current === plan;

  return (
    <GlassCard className={`p-6 relative ${p.popular ? 'border-indigo-500/40 bg-white/10' : ''}`}>
      {p.popular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full text-[10px] font-semibold text-white">
          Most Popular
        </div>
      )}
      <h3 className="text-lg font-bold text-white">{p.name}</h3>
      <div className="mt-2 flex items-baseline gap-1">
        <span className="text-3xl font-bold text-white">{p.price}</span>
        <span className="text-sm text-white/40">{p.period}</span>
      </div>
      <ul className="mt-5 space-y-2.5">
        {p.features.map((f, i) => (
          <li key={i} className="flex items-center gap-2 text-sm text-white/70">
            <HiOutlineCheck className="w-4 h-4 text-indigo-400 shrink-0" />
            {f}
          </li>
        ))}
      </ul>
      <div className="mt-6">
        {isCurrentPlan ? (
          <GlassButton variant="secondary" className="w-full" disabled>
            Current Plan
          </GlassButton>
        ) : (
          <GlassButton
            variant={p.popular ? 'primary' : 'secondary'}
            className="w-full"
            onClick={() => onSelect(plan)}
          >
            {plan === 'free' ? 'Downgrade' : 'Upgrade'}
          </GlassButton>
        )}
      </div>
    </GlassCard>
  );
}
