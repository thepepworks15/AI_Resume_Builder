export default function CreativeTemplate({ data }) {
  const { personalInfo = {}, summary, experience = [], education = [], skills = [], projects = [], certifications = [], sectionOrder = [] } = data;

  // Split sections: sidebar gets personalInfo, skills, certifications; main gets the rest
  const sidebarSections = ['skills', 'certifications', 'education'];
  const mainSections = sectionOrder.filter((s) => !sidebarSections.includes(s) && s !== 'personalInfo');

  const renderMain = (sectionId) => {
    switch (sectionId) {
      case 'summary': return summary ? (
        <MainSection key={sectionId} title="About Me">
          <p className="text-gray-600 text-xs leading-relaxed">{summary}</p>
        </MainSection>
      ) : null;
      case 'experience': return experience.length > 0 ? (
        <MainSection key={sectionId} title="Experience">
          {experience.map((exp, i) => (
            <div key={i} className="mb-4 last:mb-0 relative pl-4 border-l-2 border-pink-300">
              <h4 className="font-bold text-sm text-gray-900">{exp.position}</h4>
              <p className="text-xs text-pink-600 font-medium">{exp.company}{exp.location ? ` · ${exp.location}` : ''}</p>
              <p className="text-xs text-gray-400">{exp.startDate}{exp.startDate && ' - '}{exp.current ? 'Present' : exp.endDate}</p>
              {exp.bullets?.filter(Boolean).length > 0 && (
                <ul className="mt-1 space-y-0.5">
                  {exp.bullets.filter(Boolean).map((b, j) => (
                    <li key={j} className="text-xs text-gray-600">▸ {b}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </MainSection>
      ) : null;
      case 'projects': return projects.length > 0 ? (
        <MainSection key={sectionId} title="Projects">
          {projects.map((proj, i) => (
            <div key={i} className="mb-3 last:mb-0">
              <h4 className="font-bold text-sm text-gray-900">{proj.name}</h4>
              {proj.description && <p className="text-xs text-gray-600 mt-0.5">{proj.description}</p>}
              {proj.technologies?.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-1">
                  {proj.technologies.map((t, j) => (
                    <span key={j} className="text-[9px] bg-pink-50 text-pink-600 px-1.5 py-0.5 rounded">{t}</span>
                  ))}
                </div>
              )}
              {proj.bullets?.filter(Boolean).map((b, j) => (
                <p key={j} className="text-xs text-gray-600 mt-0.5">▸ {b}</p>
              ))}
            </div>
          ))}
        </MainSection>
      ) : null;
      default: return null;
    }
  };

  return (
    <div className="flex min-h-[1123px]" style={{ fontSize: '10pt', lineHeight: '1.5' }}>
      {/* Sidebar */}
      <div className="w-[260px] bg-gray-900 text-white px-6 py-8 shrink-0">
        {/* Avatar circle */}
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-pink-400 to-amber-400 mx-auto mb-4 flex items-center justify-center text-3xl font-bold text-white">
          {personalInfo.fullName?.charAt(0) || '?'}
        </div>
        <h1 className="text-lg font-bold text-center">{personalInfo.fullName || 'Your Name'}</h1>

        <div className="mt-4 space-y-1.5 text-xs text-gray-300">
          {personalInfo.email && <p>✉ {personalInfo.email}</p>}
          {personalInfo.phone && <p>✆ {personalInfo.phone}</p>}
          {personalInfo.location && <p>⌂ {personalInfo.location}</p>}
          {personalInfo.linkedin && <p>in {personalInfo.linkedin}</p>}
          {personalInfo.website && <p>⚯ {personalInfo.website}</p>}
        </div>

        {/* Skills */}
        {skills.length > 0 && (
          <div className="mt-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-pink-400 mb-2">Skills</h3>
            {skills.map((cat, i) => (
              <div key={i} className="mb-2">
                {cat.category && <p className="text-xs font-semibold text-gray-200">{cat.category}</p>}
                <div className="flex flex-wrap gap-1 mt-0.5">
                  {cat.items?.map((item, j) => (
                    <span key={j} className="text-[9px] bg-white/10 text-gray-300 px-1.5 py-0.5 rounded">{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Education */}
        {education.length > 0 && (
          <div className="mt-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-pink-400 mb-2">Education</h3>
            {education.map((edu, i) => (
              <div key={i} className="mb-2">
                <p className="text-xs font-semibold text-white">{edu.degree}</p>
                <p className="text-[10px] text-gray-400">{edu.institution}</p>
                <p className="text-[10px] text-gray-500">{edu.startDate} - {edu.endDate}</p>
              </div>
            ))}
          </div>
        )}

        {/* Certifications */}
        {certifications.length > 0 && (
          <div className="mt-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-pink-400 mb-2">Certifications</h3>
            {certifications.map((cert, i) => (
              <div key={i} className="mb-1.5">
                <p className="text-xs text-white font-medium">{cert.name}</p>
                {cert.issuer && <p className="text-[10px] text-gray-400">{cert.issuer}</p>}
                {cert.url && <p className="text-[10px] text-pink-300 break-all">{cert.url}</p>}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="flex-1 px-8 py-8">
        {mainSections.map(renderMain)}
      </div>
    </div>
  );
}

function MainSection({ title, children }) {
  return (
    <div className="mb-5">
      <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-2 pb-1 border-b-2 border-pink-400">
        {title}
      </h2>
      {children}
    </div>
  );
}
