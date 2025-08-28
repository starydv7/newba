require('dotenv').config({ path: './env.example' });
const twilio = require('twilio');

async function testDirectSMS() {
  try {
    console.log('🧪 Testing Direct SMS to your phone...');
    
    // Check environment variables
    console.log('📋 Environment Variables:');
    console.log('TWILIO_ACCOUNT_SID:', process.env.TWILIO_ACCOUNT_SID);
    console.log('TWILIO_AUTH_TOKEN:', process.env.TWILIO_AUTH_TOKEN ? '✅ Set' : '❌ Missing');
    console.log('TWILIO_PHONE_NUMBER:', process.env.TWILIO_PHONE_NUMBER);
    
    // Initialize Twilio client
    const client = twilio(
      process.env.TWILIO_ACCOUNT_SID,
      process.env.TWILIO_AUTH_TOKEN
    );
    
    console.log('✅ Twilio client initialized successfully');
    
    // Generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    console.log('🔐 Generated OTP:', otp);
    
    // Test sending SMS with OTP
    console.log('📱 Sending SMS with OTP...');
    
    const result = await client.messages.create({
      body: `Your AMR Sense verification code is: ${otp}. Valid for 5 minutes. Do not share this code with anyone.`,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: '+919876543210'  // Replace with your actual phone number
    });
    
    console.log('✅ SMS sent successfully!');
    console.log('Message SID:', result.sid);
    console.log('Status:', result.status);
    console.log('To:', result.to);
    console.log('From:', result.from);
    console.log('Body:', result.body);
    
    console.log('\n📱 Check your phone for the SMS!');
    console.log('OTP Code:', otp);
    
  } catch (error) {
    console.error('❌ SMS test failed:', error.message);
    console.error('Error code:', error.code);
    console.error('More info:', error.moreInfo);
  }
}

testDirectSMS(); 