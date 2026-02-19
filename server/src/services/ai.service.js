const openai = require('../config/openai');
const ApiError = require('../utils/ApiError');
const prompts = require('../utils/prompts');

const callOpenAI = async (systemPrompt, userContent, model = 'gpt-4o-mini') => {
  if (!openai) {
    throw new ApiError(503, 'AI service is not configured. Please set OPENAI_API_KEY.');
  }

  const response = await openai.chat.completions.create({
    model,
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userContent },
    ],
    response_format: { type: 'json_object' },
    temperature: 0.7,
    max_tokens: 1500,
  });

  try {
    return JSON.parse(response.choices[0].message.content);
  } catch {
    throw new ApiError(500, 'Failed to parse AI response.');
  }
};

exports.generateBullets = async ({ jobTitle, company, jobDescription, existingBullets }) => {
  const userContent = `Job Title: ${jobTitle}
Company: ${company || 'N/A'}
Job Description: ${jobDescription || 'N/A'}
${existingBullets?.length ? `Existing Bullets to improve:\n${existingBullets.join('\n')}` : ''}`;

  return callOpenAI(prompts.BULLET_GENERATOR_SYSTEM, userContent);
};

exports.generateSummary = async ({ experience, skills, targetRole }) => {
  const userContent = `Experience: ${experience || 'N/A'}
Skills: ${Array.isArray(skills) ? skills.join(', ') : skills || 'N/A'}
Target Role: ${targetRole || 'N/A'}`;

  return callOpenAI(prompts.SUMMARY_GENERATOR_SYSTEM, userContent);
};

exports.suggestSkills = async ({ jobTitle, industry }) => {
  const userContent = `Job Title: ${jobTitle}
Industry: ${industry || 'General'}`;

  return callOpenAI(prompts.SKILL_SUGGESTER_SYSTEM, userContent);
};

exports.improveContent = async ({ content, context }) => {
  const userContent = `Content to improve: ${content}
Context: ${context || 'Resume bullet point'}`;

  return callOpenAI(prompts.CONTENT_IMPROVER_SYSTEM, userContent);
};

exports.calculateAtsScore = async ({ resumeContent, jobDescription }) => {
  const userContent = `Resume Content:
${resumeContent}

Target Job Description:
${jobDescription}`;

  return callOpenAI(prompts.ATS_SCORER_SYSTEM, userContent, 'gpt-4o-mini');
};
