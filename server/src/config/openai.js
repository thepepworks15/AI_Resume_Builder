const { OpenAI } = require('openai');
const env = require('./env');

let openai = null;

if (env.openaiApiKey) {
  openai = new OpenAI({ apiKey: env.openaiApiKey });
} else {
  console.warn('OpenAI API key not provided. AI features will be disabled.');
}

module.exports = openai;
