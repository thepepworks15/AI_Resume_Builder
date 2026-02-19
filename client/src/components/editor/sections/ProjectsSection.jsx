import { useState } from 'react';
import {
  HiOutlineCode,
  HiOutlinePlus,
  HiOutlineTrash,
  HiOutlineChevronDown,
  HiOutlineChevronUp,
} from 'react-icons/hi';
import useResumeStore from '../../../store/resumeStore';
import GlassInput from '../../ui/GlassInput';
import GlassButton from '../../ui/GlassButton';

function TechInput({ technologies, onChange }) {
  const [text, setText] = useState((technologies || []).join(', '));
  const handleBlur = () => {
    const parsed = text.split(',').map((t) => t.trim()).filter(Boolean);
    onChange(parsed);
  };
  return (
    <GlassInput
      label="Technologies (comma-separated)"
      placeholder="React, Node.js, MongoDB, Tailwind CSS"
      value={text}
      onChange={(e) => setText(e.target.value)}
      onBlur={handleBlur}
    />
  );
}

export default function ProjectsSection() {
  const [isOpen, setIsOpen] = useState(true);
  const {
    activeResume,
    addProject,
    updateProject,
    removeProject,
  } = useResumeStore();

  if (!activeResume) return null;

  const projects = activeResume.projects || [];

  // Technologies handled by TechInput sub-component below

  const handleBulletChange = (projIndex, bulletIndex, value) => {
    const newBullets = [...projects[projIndex].bullets];
    newBullets[bulletIndex] = value;
    updateProject(projIndex, 'bullets', newBullets);
  };

  const addBullet = (projIndex) => {
    const newBullets = [...projects[projIndex].bullets, ''];
    updateProject(projIndex, 'bullets', newBullets);
  };

  const removeBullet = (projIndex, bulletIndex) => {
    const newBullets = projects[projIndex].bullets.filter((_, i) => i !== bulletIndex);
    updateProject(projIndex, 'bullets', newBullets.length === 0 ? [''] : newBullets);
  };

  return (
    <div className="space-y-3">
      {/* Section Header */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/8 transition-all duration-200 group"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-white/8">
            <HiOutlineCode className="w-5 h-5 text-white/80" />
          </div>
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-semibold text-white/90">Projects</h3>
            <span className="text-xs text-white/30 bg-white/6 px-2 py-0.5 rounded-full">
              {projects.length}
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
          {projects.map((project, projIndex) => (
            <div
              key={projIndex}
              className="p-4 rounded-xl bg-white/5 border border-white/6 space-y-4"
            >
              {/* Item Header */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-white/50">
                  Project {projIndex + 1}
                </span>
                <button
                  onClick={() => removeProject(projIndex)}
                  className="p-1.5 rounded-lg text-white/30 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200"
                  title="Remove project"
                >
                  <HiOutlineTrash className="w-4 h-4" />
                </button>
              </div>

              {/* Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <GlassInput
                  label="Project Name"
                  placeholder="AI Resume Builder"
                  value={project.name || ''}
                  onChange={(e) => updateProject(projIndex, 'name', e.target.value)}
                />
                <GlassInput
                  label="URL"
                  placeholder="https://github.com/user/project"
                  value={project.url || ''}
                  onChange={(e) => updateProject(projIndex, 'url', e.target.value)}
                />
              </div>

              <GlassInput
                label="Description"
                type="textarea"
                placeholder="A brief description of the project, its purpose, and your role..."
                value={project.description || ''}
                onChange={(e) => updateProject(projIndex, 'description', e.target.value)}
                rows={3}
              />

              <TechInput
                key={`tech-${projIndex}-${project.technologies?.length}`}
                technologies={project.technologies}
                onChange={(parsed) => updateProject(projIndex, 'technologies', parsed)}
              />

              {/* Technology Tags Preview */}
              {project.technologies && project.technologies.length > 0 && project.technologies[0] !== '' && (
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 text-xs rounded-lg bg-white/8 text-white/60 border border-white/6"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}

              {/* Bullets */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-white/70">
                  Key Highlights
                </label>
                {(project.bullets || ['']).map((bullet, bulletIndex) => (
                  <div key={bulletIndex} className="flex items-start gap-2">
                    <span className="mt-3 text-white/20 text-xs select-none">
                      {bulletIndex + 1}.
                    </span>
                    <div className="flex-1">
                      <GlassInput
                        placeholder="Describe a key feature or achievement..."
                        value={bullet}
                        onChange={(e) => handleBulletChange(projIndex, bulletIndex, e.target.value)}
                      />
                    </div>
                    <button
                      onClick={() => removeBullet(projIndex, bulletIndex)}
                      className="mt-2.5 p-1 rounded text-white/20 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200"
                      title="Remove bullet"
                    >
                      <HiOutlineTrash className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
                <button
                  onClick={() => addBullet(projIndex)}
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
            onClick={addProject}
            className="w-full border border-dashed border-white/10 hover:border-white/20"
          >
            <HiOutlinePlus className="w-4 h-4" />
            Add Project
          </GlassButton>
        </div>
      )}
    </div>
  );
}
