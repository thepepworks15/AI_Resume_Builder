import { useState } from 'react';
import {
  HiOutlineLightningBolt,
  HiOutlinePlus,
  HiOutlineTrash,
  HiOutlineChevronDown,
  HiOutlineChevronUp,
} from 'react-icons/hi';
import useResumeStore from '../../../store/resumeStore';
import GlassInput from '../../ui/GlassInput';
import GlassButton from '../../ui/GlassButton';

function SkillItemInput({ items, onChange }) {
  const [text, setText] = useState((items || []).join(', '));

  const handleBlur = () => {
    const parsed = text.split(',').map((s) => s.trim()).filter(Boolean);
    onChange(parsed);
  };

  return (
    <GlassInput
      label="Skills (comma-separated)"
      placeholder="JavaScript, TypeScript, Python, Go"
      value={text}
      onChange={(e) => setText(e.target.value)}
      onBlur={handleBlur}
    />
  );
}

export default function SkillsSection() {
  const [isOpen, setIsOpen] = useState(true);
  const {
    activeResume,
    addSkillCategory,
    updateSkillCategory,
    updateSkillItems,
    removeSkillCategory,
  } = useResumeStore();

  if (!activeResume) return null;

  const skills = activeResume.skills || [];

  return (
    <div className="space-y-3">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/8 transition-all duration-200 group"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-white/8">
            <HiOutlineLightningBolt className="w-5 h-5 text-white/80" />
          </div>
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-semibold text-white/90">Skills</h3>
            <span className="text-xs text-white/30 bg-white/6 px-2 py-0.5 rounded-full">
              {skills.length}
            </span>
          </div>
        </div>
        {isOpen ? (
          <HiOutlineChevronUp className="w-4 h-4 text-white/40 group-hover:text-white/60 transition-colors" />
        ) : (
          <HiOutlineChevronDown className="w-4 h-4 text-white/40 group-hover:text-white/60 transition-colors" />
        )}
      </button>

      {isOpen && (
        <div className="space-y-4 px-1">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="p-4 rounded-xl bg-white/5 border border-white/6 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-white/50">
                  Category {index + 1}
                </span>
                <button
                  onClick={() => removeSkillCategory(index)}
                  className="p-1.5 rounded-lg text-white/30 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200"
                  title="Remove skill category"
                >
                  <HiOutlineTrash className="w-4 h-4" />
                </button>
              </div>

              <GlassInput
                label="Category Name"
                placeholder="Programming Languages"
                value={skill.category || ''}
                onChange={(e) => updateSkillCategory(index, e.target.value)}
              />
              <SkillItemInput
                key={`skill-${index}-${skill.items?.length}`}
                items={skill.items}
                onChange={(parsed) => updateSkillItems(index, parsed)}
              />

              {skill.items && skill.items.length > 0 && skill.items[0] !== '' && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {skill.items.map((item, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 text-xs rounded-lg bg-white/8 text-white/60 border border-white/6"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}

          <GlassButton
            variant="ghost"
            size="sm"
            onClick={addSkillCategory}
            className="w-full border border-dashed border-white/10 hover:border-white/20"
          >
            <HiOutlinePlus className="w-4 h-4" />
            Add Skill Category
          </GlassButton>
        </div>
      )}
    </div>
  );
}
