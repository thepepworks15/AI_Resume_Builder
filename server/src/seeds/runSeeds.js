const env = require('../config/env');
const connectDB = require('../config/db');
const Template = require('../models/Template');
const templates = require('./templates.seed');

const runSeeds = async () => {
  await connectDB();
  console.log('Seeding templates...');

  for (const t of templates) {
    await Template.findOneAndUpdate({ slug: t.slug }, t, { upsert: true, new: true });
  }

  console.log(`Seeded ${templates.length} templates.`);
  process.exit(0);
};

runSeeds().catch((err) => {
  console.error('Seed error:', err);
  process.exit(1);
});
