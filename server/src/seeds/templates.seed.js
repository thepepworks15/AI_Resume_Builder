const templates = [
  {
    slug: 'modern',
    name: 'Modern',
    description: 'Clean two-column layout with accent colors and modern typography.',
    category: 'free',
    features: ['two-column', 'accent-color', 'icons', 'skill-bars'],
    defaultColors: { primary: '#2563eb', secondary: '#1e293b', accent: '#7c3aed' },
    sortOrder: 1,
  },
  {
    slug: 'classic',
    name: 'Classic',
    description: 'Traditional single-column format trusted by recruiters worldwide.',
    category: 'free',
    features: ['single-column', 'serif-fonts', 'traditional', 'ats-friendly'],
    defaultColors: { primary: '#1a1a1a', secondary: '#4a4a4a', accent: '#2563eb' },
    sortOrder: 2,
  },
  {
    slug: 'creative',
    name: 'Creative',
    description: 'Bold sidebar layout with vibrant colors for creative professionals.',
    category: 'free',
    features: ['sidebar', 'bold-colors', 'profile-photo', 'icons'],
    defaultColors: { primary: '#ec4899', secondary: '#1e293b', accent: '#f59e0b' },
    sortOrder: 3,
  },
  {
    slug: 'executive',
    name: 'Executive',
    description: 'Elegant premium template with serif fonts for senior professionals.',
    category: 'premium',
    features: ['elegant', 'serif-fonts', 'two-column', 'premium-design'],
    defaultColors: { primary: '#0f172a', secondary: '#334155', accent: '#b45309' },
    sortOrder: 4,
  },
];

module.exports = templates;
