#!/usr/bin/env node

/**
 * Database Setup Script for ModernMan.ai
 * 
 * This script helps you set up separate databases for development and production.
 * Run with: node scripts/setup-databases.js
 */

import readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(prompt) {
  return new Promise((resolve) => {
    rl.question(prompt, resolve);
  });
}

async function main() {
  console.log('🗄️  ModernMan.ai Database Setup');
  console.log('=================================\n');
  
  console.log('This script will help you configure separate databases for:');
  console.log('• Development environment (local development)');
  console.log('• Production environment (deployed application)\n');
  
  console.log('Environment Variables Needed:');
  console.log('• DATABASE_URL_DEV - Development database URL');
  console.log('• DATABASE_URL_PROD - Production database URL');
  console.log('• DATABASE_URL - Fallback database URL (current setup)\n');
  
  const setupType = await question('What would you like to do?\n1. Show current configuration\n2. Show setup instructions\n3. Exit\nEnter choice (1-3): ');
  
  switch (setupType) {
    case '1':
      showCurrentConfig();
      break;
    case '2':
      showSetupInstructions();
      break;
    case '3':
      console.log('Goodbye!');
      break;
    default:
      console.log('Invalid choice. Please run the script again.');
  }
  
  rl.close();
}

function showCurrentConfig() {
  console.log('\n📋 Current Database Configuration:');
  console.log('=====================================');
  
  const dbUrl = process.env.DATABASE_URL;
  const dbUrlDev = process.env.DATABASE_URL_DEV;
  const dbUrlProd = process.env.DATABASE_URL_PROD;
  const nodeEnv = process.env.NODE_ENV || 'development';
  
  console.log(`Current Environment: ${nodeEnv}`);
  console.log(`DATABASE_URL: ${dbUrl ? '✅ Set' : '❌ Not set'}`);
  console.log(`DATABASE_URL_DEV: ${dbUrlDev ? '✅ Set' : '❌ Not set'}`);
  console.log(`DATABASE_URL_PROD: ${dbUrlProd ? '✅ Set' : '❌ Not set'}`);
  
  if (nodeEnv === 'development') {
    const activeUrl = dbUrlDev || dbUrl;
    console.log(`\n🔧 Active Database: ${activeUrl ? 'Development DB' : 'None configured'}`);
  } else {
    const activeUrl = dbUrlProd || dbUrl;
    console.log(`\n🚀 Active Database: ${activeUrl ? 'Production DB' : 'None configured'}`);
  }
}

function showSetupInstructions() {
  console.log('\n📚 Database Setup Instructions:');
  console.log('==================================');
  
  console.log('\n1. Create Development Database:');
  console.log('   • In your Replit project, create a PostgreSQL database');
  console.log('   • Copy the DATABASE_URL from the environment');
  console.log('   • Set it as DATABASE_URL_DEV in your environment variables');
  
  console.log('\n2. Create Production Database:');
  console.log('   • Create a production PostgreSQL database (e.g., Neon, Supabase, etc.)');
  console.log('   • Copy the connection URL');
  console.log('   • Set it as DATABASE_URL_PROD in your deployment environment');
  
  console.log('\n3. Environment Variables:');
  console.log('   Development (.env or Replit Secrets):');
  console.log('   DATABASE_URL_DEV=postgresql://user:pass@dev-host:5432/dev_db');
  console.log('   \n   Production (Deployment environment):');
  console.log('   DATABASE_URL_PROD=postgresql://user:pass@prod-host:5432/prod_db');
  
  console.log('\n4. Database Migration:');
  console.log('   • Development: npm run db:push');
  console.log('   • Production: NODE_ENV=production npm run db:push');
  
  console.log('\n5. How it works:');
  console.log('   • In development (NODE_ENV=development): Uses DATABASE_URL_DEV');
  console.log('   • In production (NODE_ENV=production): Uses DATABASE_URL_PROD');
  console.log('   • Fallback: Uses DATABASE_URL if specific env URL not found');
}

main().catch(console.error);