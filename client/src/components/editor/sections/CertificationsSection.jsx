import { useState } from 'react';
import {
  HiOutlineBadgeCheck,
  HiOutlinePlus,
  HiOutlineTrash,
  HiOutlineChevronDown,
  HiOutlineChevronUp,
} from 'react-icons/hi';
import useResumeStore from '../../../store/resumeStore';
import GlassInput from '../../ui/GlassInput';
import GlassButton from '../../ui/GlassButton';

export default function CertificationsSection() {
  const [isOpen, setIsOpen] = useState(true);
  const {
    activeResume,
    addCertification,
    updateCertification,
    removeCertification,
  } = useResumeStore();

  if (!activeResume) return null;

  const certifications = activeResume.certifications || [];

  return (
    <div className="space-y-3">
      {/* Section Header */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/8 transition-all duration-200 group"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-white/8">
            <HiOutlineBadgeCheck className="w-5 h-5 text-white/80" />
          </div>
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-semibold text-white/90">Certifications</h3>
            <span className="text-xs text-white/30 bg-white/6 px-2 py-0.5 rounded-full">
              {certifications.length}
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
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="p-4 rounded-xl bg-white/5 border border-white/6 space-y-4"
            >
              {/* Item Header */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-white/50">
                  Certification {index + 1}
                </span>
                <button
                  onClick={() => removeCertification(index)}
                  className="p-1.5 rounded-lg text-white/30 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200"
                  title="Remove certification"
                >
                  <HiOutlineTrash className="w-4 h-4" />
                </button>
              </div>

              {/* Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <GlassInput
                  label="Certification Name"
                  placeholder="AWS Solutions Architect"
                  value={cert.name || ''}
                  onChange={(e) => updateCertification(index, 'name', e.target.value)}
                />
                <GlassInput
                  label="Issuing Organization"
                  placeholder="Amazon Web Services"
                  value={cert.issuer || ''}
                  onChange={(e) => updateCertification(index, 'issuer', e.target.value)}
                />
                <GlassInput
                  label="Date Obtained"
                  placeholder="Mar 2024"
                  value={cert.date || ''}
                  onChange={(e) => updateCertification(index, 'date', e.target.value)}
                />
                <GlassInput
                  label="Credential URL"
                  placeholder="https://credential.net/..."
                  value={cert.url || ''}
                  onChange={(e) => updateCertification(index, 'url', e.target.value)}
                />
              </div>
            </div>
          ))}

          {/* Add Button */}
          <GlassButton
            variant="ghost"
            size="sm"
            onClick={addCertification}
            className="w-full border border-dashed border-white/10 hover:border-white/20"
          >
            <HiOutlinePlus className="w-4 h-4" />
            Add Certification
          </GlassButton>
        </div>
      )}
    </div>
  );
}
