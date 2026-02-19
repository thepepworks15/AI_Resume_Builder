/**
 * Client-side ATS score analyzer — works without OpenAI.
 * Provides keyword matching, formatting checks, and actionable suggestions.
 */

const ACTION_VERBS = [
  'achieved', 'administered', 'analyzed', 'built', 'collaborated', 'configured',
  'coordinated', 'created', 'delivered', 'designed', 'developed', 'directed',
  'drove', 'enhanced', 'established', 'executed', 'expanded', 'generated',
  'grew', 'implemented', 'improved', 'increased', 'initiated', 'integrated',
  'launched', 'led', 'managed', 'mentored', 'migrated', 'monitored',
  'negotiated', 'optimized', 'orchestrated', 'oversaw', 'pioneered', 'planned',
  'reduced', 'refactored', 'resolved', 'revamped', 'scaled', 'spearheaded',
  'streamlined', 'supervised', 'tested', 'trained', 'transformed', 'upgraded',
];

/**
 * Extract meaningful keywords from a job description.
 */
function extractKeywords(text) {
  const stopWords = new Set([
    'a', 'an', 'the', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for',
    'of', 'with', 'by', 'from', 'is', 'are', 'was', 'were', 'be', 'been',
    'being', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would',
    'could', 'should', 'may', 'might', 'shall', 'can', 'must', 'it', 'its',
    'this', 'that', 'these', 'those', 'i', 'we', 'you', 'he', 'she', 'they',
    'me', 'us', 'him', 'her', 'them', 'my', 'our', 'your', 'his', 'their',
    'what', 'which', 'who', 'whom', 'where', 'when', 'why', 'how', 'all',
    'each', 'every', 'both', 'few', 'more', 'most', 'other', 'some', 'such',
    'no', 'not', 'only', 'own', 'same', 'so', 'than', 'too', 'very', 'just',
    'about', 'above', 'after', 'again', 'also', 'am', 'as', 'because',
    'before', 'between', 'during', 'if', 'into', 'over', 'then', 'under',
    'up', 'out', 'etc', 'able', 'work', 'working', 'role', 'position',
    'looking', 'join', 'team', 'including', 'using', 'well', 'strong',
    'experience', 'skills', 'knowledge', 'understanding', 'ability',
    'responsible', 'responsibilities', 'requirements', 'required', 'preferred',
    'plus', 'years', 'year', 'minimum', 'least', 'company', 'opportunity',
  ]);

  const words = text
    .toLowerCase()
    .replace(/[^a-z0-9+#./\s-]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2 && !stopWords.has(w));

  // Count word frequency
  const freq = {};
  words.forEach((w) => {
    freq[w] = (freq[w] || 0) + 1;
  });

  // Also extract multi-word phrases (2-3 words)
  const phrases = [];
  const cleanText = text.toLowerCase().replace(/[^a-z0-9+#./\s-]/g, ' ');
  const allWords = cleanText.split(/\s+/);
  for (let i = 0; i < allWords.length - 1; i++) {
    const bigram = `${allWords[i]} ${allWords[i + 1]}`;
    if (bigram.length > 5 && !stopWords.has(allWords[i]) && !stopWords.has(allWords[i + 1])) {
      phrases.push(bigram);
    }
  }

  // Get top keywords by frequency, plus common phrases
  const keywords = Object.entries(freq)
    .filter(([, count]) => count >= 1)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 30)
    .map(([word]) => word);

  // Deduplicate phrases
  const uniquePhrases = [...new Set(phrases)].slice(0, 10);

  return [...new Set([...keywords, ...uniquePhrases])];
}

/**
 * Analyze ATS compatibility between resume content and a job description.
 */
export function analyzeAts(resumeContent, jobDescription) {
  const resumeLower = resumeContent.toLowerCase();
  const jobKeywords = extractKeywords(jobDescription);

  // 1. Keyword matching (0-30 points)
  const matchedKeywords = [];
  const missingKeywords = [];

  jobKeywords.forEach((kw) => {
    if (resumeLower.includes(kw)) {
      matchedKeywords.push(kw);
    } else {
      missingKeywords.push(kw);
    }
  });

  const keywordRatio = jobKeywords.length > 0 ? matchedKeywords.length / jobKeywords.length : 0;
  const keywordScore = Math.round(keywordRatio * 30);

  // 2. Formatting & section completeness (0-20 points)
  let formatScore = 0;
  const sectionChecks = [
    { pattern: /summary|objective|profile/i, points: 4, label: 'Professional summary' },
    { pattern: /experience|work history/i, points: 5, label: 'Work experience' },
    { pattern: /education|degree|university|college/i, points: 4, label: 'Education' },
    { pattern: /skills|technologies|proficient/i, points: 4, label: 'Skills section' },
    { pattern: /project|portfolio/i, points: 3, label: 'Projects' },
  ];

  sectionChecks.forEach(({ pattern, points }) => {
    if (pattern.test(resumeContent)) {
      formatScore += points;
    }
  });
  formatScore = Math.min(formatScore, 20);

  // 3. Content quality (0-25 points)
  let contentScore = 0;

  // Check for action verbs
  const resumeWords = resumeLower.split(/\s+/);
  const usedActionVerbs = ACTION_VERBS.filter((verb) => resumeWords.includes(verb));
  contentScore += Math.min(usedActionVerbs.length * 2, 10);

  // Check for quantifiable metrics (numbers, percentages, dollar amounts)
  const metricMatches = resumeContent.match(/\d+[%$+]|\$\d+|[0-9]+x\b|\d+\+?\s*(users|customers|clients|projects|applications|team|members|people)/gi);
  contentScore += Math.min((metricMatches?.length || 0) * 2, 10);

  // Resume length (too short is bad)
  const wordCount = resumeContent.split(/\s+/).length;
  if (wordCount > 200) contentScore += 5;
  else if (wordCount > 100) contentScore += 3;
  else contentScore += 1;

  contentScore = Math.min(contentScore, 25);

  // 4. Skills alignment (0-15 points)
  // Already covered by keyword matching, so scale it
  const skillsScore = Math.round(keywordRatio * 15);

  // 5. Overall (0-10 points)
  let overallScore = 0;
  if (wordCount >= 150 && wordCount <= 800) overallScore += 4;
  else if (wordCount > 50) overallScore += 2;

  if (usedActionVerbs.length >= 3) overallScore += 3;
  if (matchedKeywords.length >= 5) overallScore += 3;
  overallScore = Math.min(overallScore, 10);

  const totalScore = keywordScore + formatScore + contentScore + skillsScore + overallScore;

  // Generate suggestions
  const suggestions = [];

  if (missingKeywords.length > 0) {
    const top = missingKeywords.slice(0, 5).join(', ');
    suggestions.push(`Add these missing keywords to your resume: ${top}`);
  }

  if (usedActionVerbs.length < 3) {
    suggestions.push('Use more action verbs (Led, Developed, Implemented, Optimized) to start bullet points.');
  }

  if (!metricMatches || metricMatches.length < 2) {
    suggestions.push('Add quantifiable metrics (percentages, numbers, dollar amounts) to demonstrate impact.');
  }

  if (wordCount < 150) {
    suggestions.push('Your resume content is too short. Add more details about your experience and achievements.');
  }

  if (formatScore < 12) {
    suggestions.push('Ensure your resume includes all key sections: Summary, Experience, Education, and Skills.');
  }

  if (keywordRatio < 0.4) {
    suggestions.push('Your resume has low keyword alignment with the job description. Tailor your content more closely to the role.');
  }

  return {
    score: Math.min(totalScore, 100),
    breakdown: {
      keywords: keywordScore,
      formatting: formatScore,
      contentQuality: contentScore,
      skillsAlignment: skillsScore,
      overall: overallScore,
    },
    matchedKeywords: matchedKeywords.slice(0, 15),
    missingKeywords: missingKeywords.slice(0, 15),
    suggestions,
  };
}
