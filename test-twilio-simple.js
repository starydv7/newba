require('dotenv').config({ path: './env.example' });
const twilio = require('twilio');

async function testTwilio() {
  try {
    console.log('🧪 Testing Twilio Configuration...');
    
    // Check environment variables
    console.log('📋 Environment Variables:');
    console.log('TWILIO_ACCOUNT_SID:', process.env.TWILIO_ACCOUNT_SID ? '✅ Set' : '❌ Missing');
    console.log('TWILIO_AUTH_TOKEN:', process.env.TWILIO_AUTH_TOKEN ? '✅ Set' : '❌ Missing');
    console.log('TWILIO_PHONE_NUMBER:', process.env.TWILIO_PHONE_NUMBER);
    
    // Initialize Twilio client
    const client = twilio(
      process.env.TWILIO_ACCOUNT_SID,
      process.env.TWILIO_AUTH_TOKEN
    );
    
    console.log('✅ Twilio client initialized successfully');
    
    // Test sending SMS
    console.log('📱 Testing SMS sending...');
    
    const result = await client.messages.create({
      body: 'Test SMS from AMR Sense - Twilio is working!',
      from: process.env.TWILIO_PHONE_NUMBER,
      to: '+919876543210'  // Your test phone number
    });
    
    console.log('✅ SMS sent successfully!');
    console.log('Message SID:', result.sid);
    console.log('Status:', result.status);
    console.log('To:', result.to);
    console.log('From:', result.from);
    
  } catch (error) {
    console.error('❌ Twilio test failed:', error.message);
    console.error('Error code:', error.code);
    console.error('More info:', error.moreInfo);
  }
}

testTwilio(); 