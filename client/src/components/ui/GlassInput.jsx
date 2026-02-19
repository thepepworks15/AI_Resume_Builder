import { clsx } from 'clsx';

export default function GlassInput({ label, error, className = '', ...props }) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label className="block text-sm font-medium text-white/70">{label}</label>
      )}
      {props.type === 'textarea' ? (
        <textarea
          className={clsx('glass-input w-full px-4 py-3 text-sm resize-none', className)}
          {...props}
          type={undefined}
        />
      ) : (
        <input
          className={clsx('glass-input w-full px-4 py-3 text-sm', className)}
          {...props}
        />
      )}
      {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
    </div>
  );
}
