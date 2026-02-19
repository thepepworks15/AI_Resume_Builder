export default function ExecutiveTemplate({ data }) {
  const { personalInfo = {}, summary, experience = [], education = [], skills = [], projects = [], certifications = [], sectionOrder = [] } = data;

  const renderSection = (sectionId) => {
    switch (sectionId) {
      case 'personalInfo': return null;
      case 'summary': return summary ? (
        <Section key={sectionId} title="Executive Summary">
          <p className="text-gray-600 text-xs leading-relaxed italic">{summary}</p>
        </Section>
      ) : null;
      case 'experience': return experience.length > 0 ? (
        <Section key={sectionId} title="Professional Experience">
          {experience.map((exp, i) => (
            <div key={i} className="mb-4 last:mb-0">
              <div className="flex justify-between items-baseline">
                <h3 className="font-semibold text-sm" style={{ color: '#0f172a' }}>{exp.position}</h3>
                <span className="text-xs text-gray-400 font-light">{exp.startDate} — {exp.current ? 'Present' : exp.endDate}</span>
              </div>
              <p className="text-xs font-medium" style={{ color: '#b45309' }}>{exp.company}{exp.location ? `, ${exp.location}` : ''}</p>
              {exp.bullets?.filter(Boolean).length > 0 && (
                <ul className="mt-1.5 space-y-0.5">
                  {exp.bullets.filter(Boolean).map((b, j) => (
                    <li key={j} className="text-xs text-gray-600 flex gap-2">
                      <span className="text-amber-600">—</span><span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </Section>
      ) : null;
      case 'education': return education.length > 0 ? (
        <Section key={sectionId} title="Education">
          {education.map((edu, i) => (
            <div key={i} className="flex justify-between mb-2">
              <div>
                <span className="font-semibold text-sm text-gray-900">{edu.degree}{edu.field ? `, ${edu.field}` : ''}</span>
                <p className="text-xs text-gray-500">{edu.institution}{edu.gpa ? ` | GPA: ${edu.gpa}` : ''}</p>
              </div>
              <span className="text-xs text-gray-400">{edu.endDate}</span>
            </div>
          ))}
        </Section>
      ) : null;
      case 'skills': return skills.length > 0 ? (
        <Section key={sectionId} title="Core Competencies">
          <div className="grid grid-cols-3 gap-x-4 gap-y-1">
            {skills.flatMap((cat) => cat.items || []).map((skill, i) => (
              <p key={i} className="text-xs text-gray-600 flex items-center gap-1.5">
                <span className="w-1 h-1 bg-amber-600 rounded-full shrink-0" />
                {skill}
              </p>
            ))}
          </div>
        </Section>
      ) : null;
      case 'projects': return projects.length > 0 ? (
        <Section key={sectionId} title="Key Projects">
          {projects.map((proj, i) => (
            <div key={i} className="mb-2">
              <h4 className="font-semibold text-sm text-gray-900">{proj.name}</h4>
              {proj.description && <p className="text-xs text-gray-600 italic">{proj.description}</p>}
              {proj.bullets?.filter(Boolean).map((b, j) => (
                <p key={j} className="text-xs text-gray-600">— {b}</p>
              ))}
            </div>
          ))}
        </Section>
      ) : null;
      case 'certifications': return certifications.length > 0 ? (
        <Section key={sectionId} title="Certifications & Awards">
          {certifications.map((cert, i) => (
            <div key={i} className="mb-0.5">
              <p className="text-xs text-gray-700">
                <span className="font-medium">{cert.name}</span>
                {cert.issuer && <span className="text-gray-400"> — {cert.issuer}</span>}
                {cert.date && <span className="text-gray-400"> ({cert.date})</span>}
              </p>
              {cert.url && <p className="text-xs text-amber-700">{cert.url}</p>}
            </div>
          ))}
        </Section>
      ) : null;
      default: return null;
    }
  };

  return (
    <div className="px-12 py-10" style={{ fontSize: '10pt', lineHeight: '1.6', fontFamily: "'Georgia', serif", color: '#1e293b' }}>
      {/* Header */}
      <div className="text-center mb-6">
        <h1 className="text-3xl font-light tracking-[0.2em] uppercase" style={{ color: '#0f172a' }}>
          {personalInfo.fullName || 'Your Name'}
        </h1>
        <div className="w-16 h-[2px] mx-auto mt-3 mb-3" style={{ backgroundColor: '#b45309' }} />
        <div className="flex flex-wrap justify-center gap-x-4 text-xs text-gray-400">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
          {personalInfo.linkedin && <span>{personalInfo.linkedin}</span>}
          {personalInfo.website && <span>{personalInfo.website}</span>}
        </div>
      </div>

      {sectionOrder.map(renderSection)}
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div className="mb-5">
      <h2 className="text-xs font-semibold uppercase tracking-[0.15em] pb-1.5 mb-2.5 border-b" style={{ color: '#b45309', borderColor: '#e5e7eb' }}>
        {title}
      </h2>
      {children}
    </div>
  );
}
