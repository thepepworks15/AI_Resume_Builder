import { useState } from 'react';
import {
  HiOutlineBriefcase,
  HiOutlinePlus,
  HiOutlineTrash,
  HiOutlineChevronDown,
  HiOutlineChevronUp,
} from 'react-icons/hi';
import useResumeStore from '../../../store/resumeStore';
import GlassInput from '../../ui/GlassInput';
import GlassButton from '../../ui/GlassButton';

export default function ExperienceSection() {
  const [isOpen, setIsOpen] = useState(true);
  const {
    activeResume,
    addExperience,
    updateExperience,
    removeExperience,
    updateExperienceBullets,
  } = useResumeStore();

  if (!activeResume) return null;

  const experience = activeResume.experience || [];

  const handleBulletChange = (expIndex, bulletIndex, value) => {
    const newBullets = [...experience[expIndex].bullets];
    newBullets[bulletIndex] = value;
    updateExperienceBullets(expIndex, newBullets);
  };

  const addBullet = (expIndex) => {
    const newBullets = [...experience[expIndex].bullets, ''];
    updateExperienceBullets(expIndex, newBullets);
  };

  const removeBullet = (expIndex, bulletIndex) => {
    const newBullets = experience[expIndex].bullets.filter((_, i) => i !== bulletIndex);
    updateExperienceBullets(expIndex, newBullets.length === 0 ? [''] : newBullets);
  };

  return (
    <div className="space-y-3">
      {/* Section Header */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/[0.08] transition-all duration-200 group"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-white/[0.08]">
            <HiOutlineBriefcase className="w-5 h-5 text-white/80" />
          </div>
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-semibold text-white/90">Experience</h3>
            <span className="text-xs text-white/30 bg-white/[0.06] px-2 py-0.5 rounded-full">
              {experience.length}
            </span>
          </div>
        </div>
        {isOpen ? (
          <HiOutlineChevronUp className="w-4 h-4 text-white/40 group-hover:text-white/60 transition-colors" />
        ) : (
          <HiOutlineChevronDown className="w-4 h-4 text-white/40 group-hover:text-white/60 transition-colors" />
        )}
      </button>

      {/* Section Content */}
      {isOpen && (
        <div className="space-y-4 px-1">
          {experience.map((exp, expIndex) => (
            <div
              key={expIndex}
              className="p-4 rounded-xl bg-white/5 border border-white/[0.06] space-y-4"
            >
              {/* Item Header */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-white/50">
                  Position {expIndex + 1}
                </span>
                <button
                  onClick={() => removeExperience(expIndex)}
                  className="p-1.5 rounded-lg text-white/30 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200"
                  title="Remove experience"
                >
                  <HiOutlineTrash className="w-4 h-4" />
                </button>
              </div>

              {/* Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <GlassInput
                  label="Company"
                  placeholder="Acme Corporation"
                  value={exp.company || ''}
                  onChange={(e) => updateExperience(expIndex, 'company', e.target.value)}
                />
                <GlassInput
                  label="Position"
                  placeholder="Software Engineer"
                  value={exp.position || ''}
                  onChange={(e) => updateExperience(expIndex, 'position', e.target.value)}
                />
                <GlassInput
                  label="Location"
                  placeholder="San Francisco, CA"
                  value={exp.location || ''}
                  onChange={(e) => updateExperience(expIndex, 'location', e.target.value)}
                />
                <div className="grid grid-cols-2 gap-3">
                  <GlassInput
                    label="Start Date"
                    placeholder="Jan 2023"
                    value={exp.startDate || ''}
                    onChange={(e) => updateExperience(expIndex, 'startDate', e.target.value)}
                  />
                  <GlassInput
                    label="End Date"
                    placeholder="Present"
                    value={exp.endDate || ''}
                    onChange={(e) => updateExperience(expIndex, 'endDate', e.target.value)}
                    disabled={exp.current}
                  />
                </div>
              </div>

              {/* Current Checkbox */}
              <label className="flex items-center gap-2 cursor-pointer group/check">
                <input
                  type="checkbox"
                  checked={exp.current || false}
                  onChange={(e) => {
                    updateExperience(expIndex, 'current', e.target.checked);
                    if (e.target.checked) {
                      updateExperience(expIndex, 'endDate', 'Present');
                    }
                  }}
                  className="w-4 h-4 rounded border-white/20 bg-white/5 text-blue-500 focus:ring-blue-500/30 focus:ring-offset-0"
                />
                <span className="text-sm text-white/50 group-hover/check:text-white/70 transition-colors">
                  I currently work here
                </span>
              </label>

              {/* Bullets */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-white/70">
                  Key Achievements / Responsibilities
                </label>
                {(exp.bullets || ['']).map((bullet, bulletIndex) => (
                  <div key={bulletIndex} className="flex items-start gap-2">
                    <span className="mt-3 text-white/20 text-xs select-none">
                      {bulletIndex + 1}.
                    </span>
                    <div className="flex-1">
                      <GlassInput
                        placeholder="Describe your achievement or responsibility..."
                        value={bullet}
                        onChange={(e) => handleBulletChange(expIndex, bulletIndex, e.target.value)}
                      />
                    </div>
                    <button
                      onClick={() => removeBullet(expIndex, bulletIndex)}
                      className="mt-2.5 p-1 rounded text-white/20 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200"
                      title="Remove bullet"
                    >
                      <HiOutlineTrash className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
                <button
                  onClick={() => addBullet(expIndex)}
                  className="flex items-center gap-1.5 text-xs text-white/40 hover:text-white/70 transition-colors mt-1"
                >
                  <HiOutlinePlus className="w-3.5 h-3.5" />
                  Add bullet point
                </button>
              </div>
            </div>
          ))}

          {/* Add Button */}
          <GlassButton
            variant="ghost"
            size="sm"
            onClick={addExperience}
            className="w-full border border-dashed border-white/10 hover:border-white/20"
          >
            <HiOutlinePlus className="w-4 h-4" />
            Add Experience
          </GlassButton>
        </div>
      )}
    </div>
  );
}
