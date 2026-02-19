// Client-side AI fallback when OpenAI server is unavailable

export function generateFallbackSummary({ experience, skills, targetRole }) {
  const parts = [];

  if (targetRole) {
    parts.push(`Results-driven ${targetRole}`);
  } else if (experience) {
    parts.push('Experienced professional');
  } else {
    parts.push('Motivated professional');
  }

  if (experience) {
    const expItems = experience.split(',').map((e) => e.trim()).filter(Boolean);
    if (expItems.length > 0) {
      parts.push(`with a proven track record in ${expItems.slice(0, 2).join(' and ')}`);
    }
  }

  if (skills) {
    const skillItems = skills.split(',').map((s) => s.trim()).filter(Boolean);
    if (skillItems.length > 0) {
      parts.push(`Skilled in ${skillItems.slice(0, 5).join(', ')}.`);
    }
  }

  parts.push('Passionate about delivering high-quality results and driving innovation in a collaborative environment.');

  return parts.join(' ');
}

const SKILL_DATABASE = {
  'Software Engineer': {
    'Programming Languages': ['JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'Go'],
    Frameworks: ['React', 'Node.js', 'Express', 'Next.js', 'Django', 'Spring Boot'],
    Tools: ['Git', 'Docker', 'AWS', 'CI/CD', 'Kubernetes', 'Terraform'],
    Concepts: ['REST APIs', 'Microservices', 'Agile', 'TDD', 'System Design'],
  },
  'Frontend Developer': {
    'Languages': ['JavaScript', 'TypeScript', 'HTML5', 'CSS3'],
    Frameworks: ['React', 'Vue.js', 'Angular', 'Next.js', 'Svelte'],
    'Styling': ['Tailwind CSS', 'Sass', 'Styled Components', 'CSS Modules'],
    Tools: ['Webpack', 'Vite', 'Jest', 'Cypress', 'Figma', 'Storybook'],
  },
  'Backend Developer': {
    'Languages': ['Node.js', 'Python', 'Java', 'Go', 'Rust'],
    Databases: ['PostgreSQL', 'MongoDB', 'Redis', 'MySQL', 'DynamoDB'],
    'Cloud & DevOps': ['AWS', 'Docker', 'Kubernetes', 'CI/CD', 'Terraform'],
    Concepts: ['REST APIs', 'GraphQL', 'Microservices', 'Event-Driven Architecture'],
  },
  'Data Scientist': {
    'Languages': ['Python', 'R', 'SQL', 'Julia'],
    'ML & AI': ['TensorFlow', 'PyTorch', 'Scikit-learn', 'NLP', 'Computer Vision'],
    Tools: ['Jupyter', 'Pandas', 'NumPy', 'Spark', 'Tableau', 'Power BI'],
    Concepts: ['Statistical Analysis', 'A/B Testing', 'Feature Engineering', 'Deep Learning'],
  },
  'Product Manager': {
    Strategy: ['Product Roadmapping', 'Market Research', 'Competitive Analysis', 'User Research'],
    'Tools': ['Jira', 'Figma', 'Miro', 'Amplitude', 'Mixpanel'],
    Skills: ['Stakeholder Management', 'Agile/Scrum', 'A/B Testing', 'Data Analysis'],
    Leadership: ['Cross-functional Collaboration', 'Sprint Planning', 'OKRs', 'Prioritization'],
  },
  default: {
    Technical: ['Microsoft Office', 'Google Workspace', 'Data Analysis', 'SQL'],
    Soft: ['Communication', 'Leadership', 'Problem Solving', 'Team Collaboration'],
    Tools: ['Jira', 'Slack', 'Confluence', 'Trello'],
    Concepts: ['Project Management', 'Agile', 'Strategic Planning', 'Process Improvement'],
  },
};

export function suggestFallbackSkills({ jobTitle, industry }) {
  const title = (jobTitle || '').toLowerCase();
  let match = null;

  for (const [key, value] of Object.entries(SKILL_DATABASE)) {
    if (key === 'default') continue;
    if (title.includes(key.toLowerCase()) || key.toLowerCase().includes(title)) {
      match = value;
      break;
    }
  }

  return match || SKILL_DATABASE.default;
}

const ACTION_VERBS = [
  'Spearheaded', 'Implemented', 'Developed', 'Optimized', 'Streamlined',
  'Engineered', 'Orchestrated', 'Delivered', 'Architected', 'Transformed',
];

export function improveFallbackContent({ content }) {
  let improved = content.trim();

  // Capitalize first letter
  improved = improved.charAt(0).toUpperCase() + improved.slice(1);

  // Replace weak starting verbs
  const weakStarts = /^(Helped|Did|Made|Worked on|Was responsible for|Assisted with)\s/i;
  if (weakStarts.test(improved)) {
    const verb = ACTION_VERBS[Math.floor(Math.random() * ACTION_VERBS.length)];
    improved = improved.replace(weakStarts, `${verb} `);
  }

  // Add period if missing
  if (!/[.!]$/.test(improved)) {
    improved += '.';
  }

  return improved;
}
