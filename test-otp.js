const https = require('https');
const http = require('http');

const BASE_URL = 'http://localhost:3000/api/v1/auth';

function makeRequest(url, options, data) {
  return new Promise((resolve, reject) => {
    const urlObj = new URL(url);
    const isHttps = urlObj.protocol === 'https:';
    const client = isHttps ? https : http;
    
    const requestOptions = {
      hostname: urlObj.hostname,
      port: urlObj.port,
      path: urlObj.pathname,
      method: options.method || 'GET',
      headers: options.headers || {}
    };

    const req = client.request(requestOptions, (res) => {
      let responseData = '';
      
      res.on('data', (chunk) => {
        responseData += chunk;
      });
      
      res.on('end', () => {
        try {
          const jsonData = JSON.parse(responseData);
          resolve({
            status: res.statusCode,
            data: jsonData,
            ok: res.statusCode >= 200 && res.statusCode < 300
          });
        } catch (error) {
          resolve({
            status: res.statusCode,
            data: responseData,
            ok: res.statusCode >= 200 && res.statusCode < 300
          });
        }
      });
    });

    req.on('error', (error) => {
      reject(error);
    });

    if (data) {
      req.write(JSON.stringify(data));
    }
    
    req.end();
  });
}

async function testSendOTP() {
  try {
    console.log('🧪 Testing Send OTP...');
    
    const response = await makeRequest(`${BASE_URL}/send-otp`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      }
    }, {
      phoneNumber: '7023187422',
      purpose: 'login'
    });

    console.log('📱 Send OTP Response:', response.data);
    
    if (response.ok) {
      console.log('✅ Send OTP Test: PASSED');
      return response.data;
    } else {
      console.log('❌ Send OTP Test: FAILED');
      return null;
    }
  } catch (error) {
    console.error('❌ Send OTP Error:', error.message);
    return null;
  }
}

async function testVerifyOTP(phoneNumber, otpCode) {
  try {
    console.log('🧪 Testing Verify OTP...');
    
    const response = await makeRequest(`${BASE_URL}/verify-otp`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      }
    }, {
      phoneNumber: phoneNumber,
      otpCode: otpCode,
      purpose: 'login'
    });

    console.log('✅ Verify OTP Response:', response.data);
    
    if (response.ok) {
      console.log('✅ Verify OTP Test: PASSED');
      return response.data;
    } else {
      console.log('❌ Verify OTP Test: FAILED');
      return null;
    }
  } catch (error) {
    console.error('❌ Verify OTP Error:', error.message);
    return null;
  }
}

async function testLoginWithOTP(phoneNumber, otpCode) {
  try {
    console.log('🧪 Testing Login with OTP...');
    
    const response = await makeRequest(`${BASE_URL}/login-with-otp`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      }
    }, {
      phoneNumber: phoneNumber,
      otpCode: otpCode
    });

    console.log('🔐 Login with OTP Response:', response.data);
    
    if (response.ok) {
      console.log('✅ Login with OTP Test: PASSED');
      return response.data;
    } else {
      console.log('❌ Login with OTP Test: FAILED');
      return null;
    }
  } catch (error) {
    console.error('❌ Login with OTP Error:', error.message);
    return null;
  }
}

async function runTests() {
  console.log('🚀 Starting Twilio OTP Tests...\n');
  
  // Test 1: Send OTP
  const sendResult = await testSendOTP();
  
  if (sendResult) {
    console.log('\n📋 Next Steps:');
    console.log('1. Check your phone for OTP SMS');
    console.log('2. Check database for stored OTP');
    console.log('3. Test verify endpoint with the OTP code');
    
    // You can manually test verify and login with the OTP you receive
    console.log('\n💡 To test verify and login:');
    console.log('   - Replace "123456" with the actual OTP you receive');
    console.log('   - Run: node test-otp-verify.js');
  }
  
  console.log('\n🎯 Tests completed!');
}

// Run the tests
runTests().catch(console.error); 