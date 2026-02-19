import { useState } from 'react';
import { HiOutlineUser, HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker, HiOutlineGlobe, HiOutlineChevronDown, HiOutlineChevronUp } from 'react-icons/hi';
import useResumeStore from '../../../store/resumeStore';
import GlassInput from '../../ui/GlassInput';

const FIELDS = [
  { key: 'fullName', label: 'Full Name', placeholder: 'John Doe', icon: HiOutlineUser },
  { key: 'email', label: 'Email', placeholder: 'john@example.com', type: 'email', icon: HiOutlineMail },
  { key: 'phone', label: 'Phone', placeholder: '+1 (555) 123-4567', type: 'tel', icon: HiOutlinePhone },
  { key: 'location', label: 'Location', placeholder: 'San Francisco, CA', icon: HiOutlineLocationMarker },
  { key: 'linkedin', label: 'LinkedIn', placeholder: 'linkedin.com/in/johndoe', icon: HiOutlineGlobe },
  { key: 'website', label: 'Website', placeholder: 'johndoe.com', icon: HiOutlineGlobe },
];

export default function PersonalInfoSection() {
  const [isOpen, setIsOpen] = useState(true);
  const { activeResume, updatePersonalInfo } = useResumeStore();

  if (!activeResume) return null;

  const personalInfo = activeResume.personalInfo || {};

  return (
    <div className="space-y-3">
      {/* Section Header */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/[0.08] transition-all duration-200 group"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-white/[0.08]">
            <HiOutlineUser className="w-5 h-5 text-white/80" />
          </div>
          <h3 className="text-sm font-semibold text-white/90">Personal Information</h3>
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
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {FIELDS.map(({ key, label, placeholder, type }) => (
              <GlassInput
                key={key}
                label={label}
                type={type || 'text'}
                placeholder={placeholder}
                value={personalInfo[key] || ''}
                onChange={(e) => updatePersonalInfo(key, e.target.value)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
