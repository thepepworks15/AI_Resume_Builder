import { clsx } from 'clsx';

export default function GlassCard({ children, className = '', hover = false, ...props }) {
  return (
    <div
      className={clsx(
        'bg-white/8 backdrop-blur-xl border border-white/[0.12] rounded-2xl shadow-lg shadow-black/10',
        hover && 'hover:bg-white/[0.12] hover:border-white/[0.2] transition-all duration-300 cursor-pointer',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
