import { useState } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { HiOutlineMenu, HiChevronDown, HiChevronRight } from 'react-icons/hi';
import useUiStore from '../../store/uiStore';
import PersonalInfoSection from './sections/PersonalInfoSection';
import SummarySection from './sections/SummarySection';
import ExperienceSection from './sections/ExperienceSection';
import EducationSection from './sections/EducationSection';
import SkillsSection from './sections/SkillsSection';
import ProjectsSection from './sections/ProjectsSection';
import CertificationsSection from './sections/CertificationsSection';

const SECTION_COMPONENTS = {
  personalInfo: PersonalInfoSection,
  summary: SummarySection,
  experience: ExperienceSection,
  education: EducationSection,
  skills: SkillsSection,
  projects: ProjectsSection,
  certifications: CertificationsSection,
};

export default function SectionItem({ id, label }) {
  const [expanded, setExpanded] = useState(id === 'personalInfo');
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 50 : undefined,
    opacity: isDragging ? 0.8 : 1,
  };

  const SectionComponent = SECTION_COMPONENTS[id];

  return (
    <div ref={setNodeRef} style={style} className="animate-fade-in">
      <div className={`bg-white/4 backdrop-blur-md border rounded-xl transition-colors ${
        isDragging ? 'border-indigo-500/30 shadow-lg shadow-indigo-500/10' : 'border-white/[0.08]'
      }`}>
        {/* Header */}
        <div
          className="flex items-center gap-2 px-4 py-3 cursor-pointer select-none"
          onClick={() => setExpanded(!expanded)}
        >
          <button
            className="text-white/30 hover:text-white/60 cursor-grab active:cursor-grabbing touch-none"
            {...attributes}
            {...listeners}
          >
            <HiOutlineMenu className="w-4 h-4" />
          </button>
          {expanded ? (
            <HiChevronDown className="w-4 h-4 text-white/40" />
          ) : (
            <HiChevronRight className="w-4 h-4 text-white/40" />
          )}
          <span className="text-sm font-medium text-white/80">{label}</span>
        </div>

        {/* Content */}
        {expanded && SectionComponent && (
          <div className="px-4 pb-4 border-t border-white/[0.05]">
            <SectionComponent />
          </div>
        )}
      </div>
    </div>
  );
}
