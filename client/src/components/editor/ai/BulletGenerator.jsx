import { useState } from 'react';
import { HiOutlineSparkles } from 'react-icons/hi';
import { generateBullets } from '../../../api/ai.api';
import GlassButton from '../../ui/GlassButton';

export default function BulletGenerator({ jobTitle, company, onApply }) {
  const [loading, setLoading] = useState(false);
  const [bullets, setBullets] = useState(null);
  const [error, setError] = useState(null);

  const handleGenerate = async () => {
    if (!jobTitle) return;
    setLoading(true);
    setError(null);
    try {
      const { data } = await generateBullets({ jobTitle, company });
      setBullets(data.bullets || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to generate bullets.');
    }
    setLoading(false);
  };

  return (
    <div className="mt-2 space-y-2">
      <GlassButton variant="ghost" size="sm" onClick={handleGenerate} loading={loading}>
        <HiOutlineSparkles className="w-3.5 h-3.5" /> AI Bullets
      </GlassButton>
      {error && <p className="text-red-400 text-xs">{error}</p>}
      {bullets && (
        <div className="space-y-1.5">
          {bullets.map((b, i) => (
            <div
              key={i}
              onClick={() => { onApply(b); setBullets(bullets.filter((_, j) => j !== i)); }}
              className="text-xs text-white/70 p-2 bg-indigo-500/10 border border-indigo-500/20 rounded-lg cursor-pointer hover:bg-indigo-500/20 transition-colors"
            >
              + {b}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
