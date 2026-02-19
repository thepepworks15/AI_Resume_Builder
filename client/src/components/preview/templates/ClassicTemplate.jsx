export default function ClassicTemplate({ data }) {
  const { personalInfo = {}, summary, experience = [], education = [], skills = [], projects = [], certifications = [], sectionOrder = [] } = data;

  const renderSection = (sectionId) => {
    switch (sectionId) {
      case 'personalInfo': return null;
      case 'summary': return summary ? <Section key={sectionId} title="PROFESSIONAL SUMMARY"><p className="text-gray-700 text-xs leading-relaxed">{summary}</p></Section> : null;
      case 'experience': return experience.length > 0 ? (
        <Section key={sectionId} title="WORK EXPERIENCE">
          {experience.map((exp, i) => (
            <div key={i} className="mb-3 last:mb-0">
              <div className="flex justify-between">
                <div>
                  <span className="font-bold text-sm">{exp.position}</span>
                  {exp.company && <span className="text-sm"> | {exp.company}</span>}
                </div>
                <span className="text-xs text-gray-500">{exp.startDate}{exp.startDate && ' - '}{exp.current ? 'Present' : exp.endDate}</span>
              </div>
              {exp.location && <p className="text-xs text-gray-500">{exp.location}</p>}
              {exp.bullets?.filter(Boolean).length > 0 && (
                <ul className="mt-1 ml-4 list-disc">
                  {exp.bullets.filter(Boolean).map((b, j) => (
                    <li key={j} className="text-xs text-gray-700">{b}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </Section>
      ) : null;
      case 'education': return education.length > 0 ? (
        <Section key={sectionId} title="EDUCATION">
          {education.map((edu, i) => (
            <div key={i} className="flex justify-between mb-2 last:mb-0">
              <div>
                <span className="font-bold text-sm">{edu.degree}{edu.field ? ` in ${edu.field}` : ''}</span>
                <p className="text-xs text-gray-500">{edu.institution}{edu.gpa ? ` - GPA: ${edu.gpa}` : ''}</p>
              </div>
              <span className="text-xs text-gray-500">{edu.startDate}{edu.startDate && ' - '}{edu.endDate}</span>
            </div>
          ))}
        </Section>
      ) : null;
      case 'skills': return skills.length > 0 ? (
        <Section key={sectionId} title="SKILLS">
          {skills.map((cat, i) => (
            <p key={i} className="text-xs text-gray-700 mb-1">
              {cat.category && <span className="font-bold">{cat.category}: </span>}
              {cat.items?.join(', ')}
            </p>
          ))}
        </Section>
      ) : null;
      case 'projects': return projects.length > 0 ? (
        <Section key={sectionId} title="PROJECTS">
          {projects.map((proj, i) => (
            <div key={i} className="mb-2 last:mb-0">
              <span className="font-bold text-sm">{proj.name}</span>
              {proj.technologies?.length > 0 && <span className="text-xs text-gray-500"> ({proj.technologies.join(', ')})</span>}
              {proj.description && <p className="text-xs text-gray-600 mt-0.5">{proj.description}</p>}
              {proj.bullets?.filter(Boolean).length > 0 && (
                <ul className="mt-0.5 ml-4 list-disc">
                  {proj.bullets.filter(Boolean).map((b, j) => (
                    <li key={j} className="text-xs text-gray-700">{b}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </Section>
      ) : null;
      case 'certifications': return certifications.length > 0 ? (
        <Section key={sectionId} title="CERTIFICATIONS">
          {certifications.map((cert, i) => (
            <div key={i} className="mb-0.5">
              <p className="text-xs text-gray-700">
                <span className="font-bold">{cert.name}</span>
                {cert.issuer && ` - ${cert.issuer}`}
                {cert.date && ` (${cert.date})`}
              </p>
              {cert.url && <p className="text-xs text-blue-600">{cert.url}</p>}
            </div>
          ))}
        </Section>
      ) : null;
      default: return null;
    }
  };

  return (
    <div className="text-gray-900 px-12 py-10" style={{ fontSize: '10pt', lineHeight: '1.5', fontFamily: "'Georgia', serif" }}>
      {/* Header */}
      <div className="text-center border-b-2 border-gray-900 pb-4 mb-5">
        <h1 className="text-2xl font-bold tracking-wide uppercase">{personalInfo.fullName || 'Your Name'}</h1>
        <div className="flex flex-wrap justify-center gap-x-3 mt-1.5 text-xs text-gray-600">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>| {personalInfo.phone}</span>}
          {personalInfo.location && <span>| {personalInfo.location}</span>}
          {personalInfo.linkedin && <span>| {personalInfo.linkedin}</span>}
          {personalInfo.website && <span>| {personalInfo.website}</span>}
        </div>
      </div>

      {sectionOrder.map(renderSection)}
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div className="mb-4">
      <h2 className="text-xs font-bold uppercase tracking-widest text-gray-900 border-b border-gray-400 pb-1 mb-2">
        {title}
      </h2>
      {children}
    </div>
  );
}
