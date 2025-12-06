import { getDb } from './db.js';
import { smsTemplates } from '../drizzle/schema.js';

const prebuiltTemplates = [
  // Real Estate Templates
  {
    templateName: "Real Estate Welcome",
    industry: "real_estate",
    category: "welcome",
    messageTemplate: "Welcome {{name}}! Thank you for choosing {{corporationName}} for your real estate venture. We're excited to help you build your property portfolio. Reply with any questions!",
    description: "Warm welcome message for new real estate clients",
    isPrebuilt: 1,
    performanceScore: 85,
  },
  {
    templateName: "Real Estate 7-Day Check-in",
    industry: "real_estate",
    category: "followup",
    messageTemplate: "Hi {{name}}! It's been a week since we set up {{corporationName}}. How's your property search going? Need help with financing or finding the right investment? We're here to assist!",
    description: "Follow-up for real estate clients after one week",
    isPrebuilt: 1,
    performanceScore: 78,
  },
  {
    templateName: "Real Estate Win-Back",
    industry: "real_estate",
    category: "winback",
    messageTemplate: "{{name}}, we haven't heard from you in a while! The real estate market is hot right now. {{corporationName}} is ready when you are. Special consultation available - reply to schedule!",
    description: "Re-engagement message for dormant real estate clients",
    isPrebuilt: 1,
    performanceScore: 72,
  },

  // Consulting Templates
  {
    templateName: "Consulting Welcome",
    industry: "consulting",
    category: "welcome",
    messageTemplate: "Welcome aboard {{name}}! {{corporationName}} is now ready to serve your clients. Our team is here to support your consulting business growth. Let's make great things happen!",
    description: "Professional welcome for consulting clients",
    isPrebuilt: 1,
    performanceScore: 88,
  },
  {
    templateName: "Consulting 30-Day Engagement",
    industry: "consulting",
    category: "followup",
    messageTemplate: "Hi {{name}}! {{corporationName}} has been active for a month. How's business? We'd love to hear about your client wins and how we can better support your consulting practice!",
    description: "Monthly check-in for consulting clients",
    isPrebuilt: 1,
    performanceScore: 82,
  },
  {
    templateName: "Consulting Win-Back",
    industry: "consulting",
    category: "winback",
    messageTemplate: "{{name}}, it's been too long! {{corporationName}} is here when you're ready to expand. New tax strategies available for consultants - let's reconnect and explore opportunities!",
    description: "Re-engagement for inactive consulting clients",
    isPrebuilt: 1,
    performanceScore: 75,
  },

  // Retail Templates
  {
    templateName: "Retail Welcome",
    industry: "retail",
    category: "welcome",
    messageTemplate: "🎉 Welcome {{name}}! {{corporationName}} is officially set up for your retail business. Time to start selling! Need help with inventory or marketing? We've got resources for you!",
    description: "Energetic welcome for retail business owners",
    isPrebuilt: 1,
    performanceScore: 90,
  },
  {
    templateName: "Retail Promotion",
    industry: "retail",
    category: "promotion",
    messageTemplate: "Hi {{name}}! Special offer for {{corporationName}}: Get 20% off our business growth package this month. Boost your retail sales with our proven strategies. Reply YES for details!",
    description: "Promotional message for retail clients",
    isPrebuilt: 1,
    performanceScore: 80,
  },
  {
    templateName: "Retail Win-Back",
    industry: "retail",
    category: "winback",
    messageTemplate: "{{name}}, we miss you! {{corporationName}} deserves the best support. Exclusive offer: Free business review + growth consultation. Let's get your retail business thriving again!",
    description: "Special offer for dormant retail clients",
    isPrebuilt: 1,
    performanceScore: 77,
  },

  // General Templates
  {
    templateName: "General Welcome",
    industry: "general",
    category: "welcome",
    messageTemplate: "Welcome {{name}}! Congratulations on setting up {{corporationName}}. We're thrilled to be part of your business journey. Reply anytime if you need assistance!",
    description: "Universal welcome message for all industries",
    isPrebuilt: 1,
    performanceScore: 83,
  },
  {
    templateName: "General Follow-up",
    industry: "general",
    category: "followup",
    messageTemplate: "Hi {{name}}! Just checking in on {{corporationName}}. How's everything going? We're here if you need any support or have questions about your business setup!",
    description: "Standard follow-up for any industry",
    isPrebuilt: 1,
    performanceScore: 76,
  },
  {
    templateName: "General Reminder",
    industry: "general",
    category: "reminder",
    messageTemplate: "{{name}}, friendly reminder about {{corporationName}}: Don't forget to file your annual report! Need help? Reply and we'll guide you through the process.",
    description: "Compliance reminder for all clients",
    isPrebuilt: 1,
    performanceScore: 85,
  },
  {
    templateName: "General Win-Back",
    industry: "general",
    category: "winback",
    messageTemplate: "Hi {{name}}, we haven't connected in a while! {{corporationName}} is still here for you. Let's catch up - reply to schedule a quick call and discuss your business goals!",
    description: "Standard re-engagement message",
    isPrebuilt: 1,
    performanceScore: 70,
  },
];

async function seedTemplates() {
  console.log('🌱 Seeding SMS templates...');
  
  const db = await getDb();
  if (!db) {
    console.error('❌ Database not available');
    process.exit(1);
  }

  try {
    // Check if templates already exist
    const existing = await db.select().from(smsTemplates).limit(1);
    if (existing.length > 0) {
      console.log('⚠️  Templates already exist, skipping seed');
      process.exit(0);
    }

    // Insert all pre-built templates
    for (const template of prebuiltTemplates) {
      await db.insert(smsTemplates).values(template);
    }

    console.log(`✅ Successfully seeded ${prebuiltTemplates.length} SMS templates`);
    console.log('   - Real Estate: 3 templates');
    console.log('   - Consulting: 3 templates');
    console.log('   - Retail: 3 templates');
    console.log('   - General: 4 templates');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Failed to seed templates:', error);
    process.exit(1);
  }
}

seedTemplates();
