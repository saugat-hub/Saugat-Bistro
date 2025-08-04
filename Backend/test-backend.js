import dotenv from 'dotenv';
import { connectDB } from './config/db.js';

// Load environment variables
dotenv.config();

console.log('🔍 Testing Backend Configuration...\n');

// Check environment variables
console.log('📋 Environment Variables:');
console.log('PORT:', process.env.PORT || 'Not set');
console.log('DB_HOST:', process.env.DB_HOST || 'Not set');
console.log('DB_USER:', process.env.DB_USER || 'Not set');
console.log('DB_NAME:', process.env.DB_NAME || 'Not set');
console.log('JWT_Token:', process.env.JWT_Token ? 'Set' : 'Not set');
console.log('ADMIN_EMAIL:', process.env.ADMIN_EMAIL || 'Not set');
console.log('ADMIN_PASSWORD:', process.env.ADMIN_PASSWORD ? 'Set' : 'Not set');
console.log('NODE_ENV:', process.env.NODE_ENV || 'Not set');

console.log('\n🔌 Testing Database Connection...');

try {
  await connectDB();
  console.log('✅ Database connection successful!');
} catch (error) {
  console.log('❌ Database connection failed:', error.message);
}

console.log('\n🎯 Backend test completed!'); 