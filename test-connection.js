const { PrismaClient } = require('@prisma/client');
require('dotenv').config();

console.log('🔍 Testing Supabase connection...');
console.log('DATABASE_URL:', process.env.DATABASE_URL ? '✅ Set' : '❌ Not set');

if (!process.env.DATABASE_URL) {
  console.error('❌ DATABASE_URL not found in .env');
  process.exit(1);
}

// Show first 50 characters (hide password)
const url = process.env.DATABASE_URL;
const masked = url.substring(0, url.indexOf('@') > -1 ? url.indexOf('@') : 50) + '...';
console.log('📡 Using:', masked);

const prisma = new PrismaClient();

async function test() {
  try {
    await prisma.$queryRaw`SELECT 1 as connected`;
    console.log('✅ Connected to Supabase successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Connection failed:', error.message);
    console.log('\n💡 Troubleshooting:');
    console.log('   1. Check your DATABASE_URL in .env');
    console.log('   2. Make sure Supabase project is active');
    console.log('   3. Verify your password is correct');
    console.log('   4. Check if you need to reset your password in Supabase');
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

test();
