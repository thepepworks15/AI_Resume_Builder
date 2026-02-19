import { useState } from 'react';
import {
  HiOutlineAcademicCap,
  HiOutlinePlus,
  HiOutlineTrash,
  HiOutlineChevronDown,
  HiOutlineChevronUp,
} from 'react-icons/hi';
import useResumeStore from '../../../store/resumeStore';
import GlassInput from '../../ui/GlassInput';
import GlassButton from '../../ui/GlassButton';

export default function EducationSection() {
  const [isOpen, setIsOpen] = useState(true);
  const {
    activeResume,
    addEducation,
    updateEducation,
    removeEducation,
  } = useResumeStore();

  if (!activeResume) return null;

  const education = activeResume.education || [];

  return (
    <div className="space-y-3">
      {/* Section Header */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/[0.08] transition-all duration-200 group"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-white/[0.08]">
            <HiOutlineAcademicCap className="w-5 h-5 text-white/80" />
          </div>
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-semibold text-white/90">Education</h3>
            <span className="text-xs text-white/30 bg-white/[0.06] px-2 py-0.5 rounded-full">
              {education.length}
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
          {education.map((edu, index) => (
            <div
              key={index}
              className="p-4 rounded-xl bg-white/5 border border-white/[0.06] space-y-4"
            >
              {/* Item Header */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-white/50">
                  Education {index + 1}
                </span>
                <button
                  onClick={() => removeEducation(index)}
                  className="p-1.5 rounded-lg text-white/30 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200"
                  title="Remove education"
                >
                  <HiOutlineTrash className="w-4 h-4" />
                </button>
              </div>

              {/* Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <GlassInput
                  label="Institution"
                  placeholder="University of California, Berkeley"
                  value={edu.institution || ''}
                  onChange={(e) => updateEducation(index, 'institution', e.target.value)}
                />
                <GlassInput
                  label="Degree"
                  placeholder="Bachelor of Science"
                  value={edu.degree || ''}
                  onChange={(e) => updateEducation(index, 'degree', e.target.value)}
                />
                <GlassInput
                  label="Field of Study"
                  placeholder="Computer Science"
                  value={edu.field || ''}
                  onChange={(e) => updateEducation(index, 'field', e.target.value)}
                />
                <GlassInput
                  label="GPA"
                  placeholder="3.8 / 4.0"
                  value={edu.gpa || ''}
                  onChange={(e) => updateEducation(index, 'gpa', e.target.value)}
                />
                <GlassInput
                  label="Start Date"
                  placeholder="Sep 2019"
                  value={edu.startDate || ''}
                  onChange={(e) => updateEducation(index, 'startDate', e.target.value)}
                />
                <GlassInput
                  label="End Date"
                  placeholder="Jun 2023"
                  value={edu.endDate || ''}
                  onChange={(e) => updateEducation(index, 'endDate', e.target.value)}
                />
              </div>
            </div>
          ))}

          {/* Add Button */}
          <GlassButton
            variant="ghost"
            size="sm"
            onClick={addEducation}
            className="w-full border border-dashed border-white/10 hover:border-white/20"
          >
            <HiOutlinePlus className="w-4 h-4" />
            Add Education
          </GlassButton>
        </div>
      )}
    </div>
  );
}
