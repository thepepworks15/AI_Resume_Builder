export default function ModernTemplate({ data }) {
  const { personalInfo = {}, summary, experience = [], education = [], skills = [], projects = [], certifications = [], sectionOrder = [] } = data;

  const renderSection = (sectionId) => {
    switch (sectionId) {
      case 'personalInfo': return null; // Rendered in header
      case 'summary': return summary ? <SummaryBlock key={sectionId} summary={summary} /> : null;
      case 'experience': return experience.length > 0 ? <ExperienceBlock key={sectionId} items={experience} /> : null;
      case 'education': return education.length > 0 ? <EducationBlock key={sectionId} items={education} /> : null;
      case 'skills': return skills.length > 0 ? <SkillsBlock key={sectionId} items={skills} /> : null;
      case 'projects': return projects.length > 0 ? <ProjectsBlock key={sectionId} items={projects} /> : null;
      case 'certifications': return certifications.length > 0 ? <CertBlock key={sectionId} items={certifications} /> : null;
      default: return null;
    }
  };

  return (
    <div className="text-gray-800" style={{ fontSize: '10pt', lineHeight: '1.5' }}>
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-10 py-8">
        <h1 className="text-3xl font-bold tracking-tight">{personalInfo.fullName || 'Your Name'}</h1>
        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-blue-100 text-xs">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
          {personalInfo.linkedin && <span>{personalInfo.linkedin}</span>}
          {personalInfo.website && <span>{personalInfo.website}</span>}
        </div>
      </div>

      {/* Body */}
      <div className="px-10 py-6 space-y-5">
        {sectionOrder.map(renderSection)}
      </div>
    </div>
  );
}

function SectionTitle({ children }) {
  return (
    <div className="mb-3">
      <h2 className="text-sm font-bold text-blue-700 uppercase tracking-wider">{children}</h2>
      <div className="h-[2px] bg-gradient-to-r from-blue-600 to-transparent mt-1" />
    </div>
  );
}

function SummaryBlock({ summary }) {
  return (
    <div>
      <SectionTitle>Summary</SectionTitle>
      <p className="text-gray-600 text-xs leading-relaxed">{summary}</p>
    </div>
  );
}

function ExperienceBlock({ items }) {
  return (
    <div>
      <SectionTitle>Experience</SectionTitle>
      <div className="space-y-4">
        {items.map((exp, i) => (
          <div key={i}>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-semibold text-sm text-gray-900">{exp.position || 'Position'}</h3>
                <p className="text-xs text-blue-600">{exp.company}{exp.location ? ` | ${exp.location}` : ''}</p>
              </div>
              <span className="text-xs text-gray-500 shrink-0">
                {exp.startDate}{exp.startDate && ' - '}{exp.current ? 'Present' : exp.endDate}
              </span>
            </div>
            {exp.bullets?.length > 0 && (
              <ul className="mt-1.5 space-y-0.5">
                {exp.bullets.filter(Boolean).map((bullet, j) => (
                  <li key={j} className="text-xs text-gray-600 flex gap-2">
                    <span className="text-blue-500 mt-1">•</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function EducationBlock({ items }) {
  return (
    <div>
      <SectionTitle>Education</SectionTitle>
      <div className="space-y-3">
        {items.map((edu, i) => (
          <div key={i} className="flex justify-between">
            <div>
              <h3 className="font-semibold text-sm text-gray-900">{edu.degree}{edu.field ? ` in ${edu.field}` : ''}</h3>
              <p className="text-xs text-gray-500">{edu.institution}{edu.gpa ? ` | GPA: ${edu.gpa}` : ''}</p>
            </div>
            <span className="text-xs text-gray-500 shrink-0">{edu.startDate}{edu.startDate && ' - '}{edu.endDate}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SkillsBlock({ items }) {
  return (
    <div>
      <SectionTitle>Skills</SectionTitle>
      <div className="space-y-1.5">
        {items.map((cat, i) => (
          <div key={i} className="flex gap-2 text-xs">
            {cat.category && <span className="font-semibold text-gray-800 shrink-0">{cat.category}:</span>}
            <span className="text-gray-600">{cat.items?.join(', ')}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProjectsBlock({ items }) {
  return (
    <div>
      <SectionTitle>Projects</SectionTitle>
      <div className="space-y-3">
        {items.map((proj, i) => (
          <div key={i}>
            <div className="flex justify-between items-start">
              <h3 className="font-semibold text-sm text-gray-900">{proj.name}</h3>
              {proj.url && <span className="text-xs text-blue-600">{proj.url}</span>}
            </div>
            {proj.description && (
              <p className="text-xs text-gray-600 mt-0.5">{proj.description}</p>
            )}
            {proj.technologies?.length > 0 && (
              <p className="text-xs text-gray-500 italic">{proj.technologies.join(', ')}</p>
            )}
            {proj.bullets?.filter(Boolean).length > 0 && (
              <ul className="mt-1 space-y-0.5">
                {proj.bullets.filter(Boolean).map((b, j) => (
                  <li key={j} className="text-xs text-gray-600 flex gap-2">
                    <span className="text-blue-500 mt-1">•</span><span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function CertBlock({ items }) {
  return (
    <div>
      <SectionTitle>Certifications</SectionTitle>
      <div className="space-y-1.5">
        {items.map((cert, i) => (
          <div key={i} className="text-xs">
            <div className="flex justify-between">
              <div>
                <span className="font-semibold text-gray-900">{cert.name}</span>
                {cert.issuer && <span className="text-gray-500"> - {cert.issuer}</span>}
              </div>
              {cert.date && <span className="text-gray-500">{cert.date}</span>}
            </div>
            {cert.url && <p className="text-blue-600 text-[10px]">{cert.url}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
