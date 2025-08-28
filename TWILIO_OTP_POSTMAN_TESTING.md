# 🧪 TWILIO OTP POSTMAN TESTING GUIDE

## 📋 **SETUP REQUIREMENTS**

### **Environment Variables:**
Make sure these are set in your `.env` file:
```env
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE_NUMBER=your_twilio_phone_number
```

### **Database Migration:**
Run the OTP migration first:
```sql
-- Run this in pgAdmin or psql
\i src/database/migrations/010_create_otp_verifications_table.sql
```

---

## 🚀 **POSTMAN COLLECTION**

### **Base URL:**
```
http://localhost:3000/api/v1/auth
```

---

## 📱 **1. SEND OTP**

### **Endpoint:**
```
POST /send-otp
```

### **Headers:**
```
Content-Type: application/json
```

### **Body (JSON):**
```json
{
  "phoneNumber": "9876543210",
  "purpose": "login"
}
```

### **Expected Response (Success - 200):**
```json
{
  "message": "OTP sent successfully",
  "phoneNumber": "+919876543210",
  "expiresIn": "5 minutes"
}
```

### **Expected Response (Error - 400):**
```json
{
  "error": "Missing phone number",
  "message": "Phone number is required"
}
```

### **Test Cases:**
1. **Valid phone number** - Should send OTP
2. **Phone with +91** - Should work with existing +91
3. **Empty phone number** - Should return error
4. **Invalid phone format** - Should return error

---

## ✅ **2. VERIFY OTP**

### **Endpoint:**
```
POST /verify-otp
```

### **Headers:**
```
Content-Type: application/json
```

### **Body (JSON):**
```json
{
  "phoneNumber": "9876543210",
  "otpCode": "123456",
  "purpose": "login"
}
```

### **Expected Response (Success - 200):**
```json
{
  "message": "OTP verified successfully",
  "phoneNumber": "+919876543210",
  "verified": true
}
```

### **Expected Response (Error - 400):**
```json
{
  "error": "Invalid OTP",
  "message": "Invalid OTP code. Please try again."
}
```

### **Test Cases:**
1. **Correct OTP** - Should verify successfully
2. **Wrong OTP** - Should return error
3. **Expired OTP** - Should return expired error
4. **Already used OTP** - Should return invalid error

---

## 🔐 **3. LOGIN WITH OTP**

### **Endpoint:**
```
POST /login-with-otp
```

### **Headers:**
```
Content-Type: application/json
```

### **Body (JSON):**
```json
{
  "phoneNumber": "9876543210",
  "otpCode": "123456"
}
```

### **Expected Response (Success - 200):**
```json
{
  "message": "Login successful",
  "user": {
    "personid": 1,
    "fullname": "Priya Sharma",
    "mobile": "+919876543210",
    "userrole": "community_worker",
    "firebase_uid": "firebase_uid_here"
  },
  "tokens": {
    "accessToken": "jwt_access_token_here",
    "refreshToken": "jwt_refresh_token_here"
  }
}
```

### **Expected Response (User Not Found - 404):**
```json
{
  "error": "User not found",
  "message": "No user found with this phone number. Please register first.",
  "requiresRegistration": true
}
```

### **Expected Response (Invalid OTP - 400):**
```json
{
  "error": "Invalid OTP",
  "message": "Invalid OTP code. Please try again."
}
```

---

## 🧪 **COMPLETE TESTING FLOW**

### **Step 1: Send OTP**
```bash
curl -X POST http://localhost:3000/api/v1/auth/send-otp \
  -H "Content-Type: application/json" \
  -d '{
    "phoneNumber": "9876543210",
    "purpose": "login"
  }'
```

### **Step 2: Check Database**
```sql
-- Check if OTP was stored
SELECT * FROM otp_verifications 
WHERE phone_number = '+919876543210' 
ORDER BY created_at DESC 
LIMIT 1;
```

### **Step 3: Verify OTP**
```bash
curl -X POST http://localhost:3000/api/v1/auth/verify-otp \
  -H "Content-Type: application/json" \
  -d '{
    "phoneNumber": "9876543210",
    "otpCode": "123456",
    "purpose": "login"
  }'
```

### **Step 4: Login with OTP**
```bash
curl -X POST http://localhost:3000/api/v1/auth/login-with-otp \
  -H "Content-Type: application/json" \
  -d '{
    "phoneNumber": "9876543210",
    "otpCode": "123456"
  }'
```

---

## 🔍 **TROUBLESHOOTING**

### **Common Issues:**

#### **1. Twilio Configuration Error:**
```
Error: SMS sending failed
```
**Solution:** Check Twilio credentials in `.env` file

#### **2. Database Connection Error:**
```
Error: OTP sending failed
```
**Solution:** Ensure PostgreSQL is running and migration is applied

#### **3. OTP Not Received:**
- Check Twilio account balance
- Verify phone number format
- Check Twilio logs

#### **4. Database Migration Error:**
```sql
-- Check if table exists
SELECT * FROM information_schema.tables 
WHERE table_name = 'otp_verifications';
```

---

## 📊 **MONITORING QUERIES**

### **Check OTP Statistics:**
```sql
-- Get OTP stats for a phone number
SELECT * FROM get_otp_stats('+919876543210');

-- Check recent OTPs
SELECT * FROM otp_verifications 
WHERE phone_number = '+919876543210' 
ORDER BY created_at DESC 
LIMIT 10;

-- Check expired OTPs
SELECT COUNT(*) FROM otp_verifications 
WHERE expires_at < CURRENT_TIMESTAMP;
```

### **Clean Up Expired OTPs:**
```sql
-- Manual cleanup
SELECT cleanup_expired_otps();
```

---

## 🎯 **TESTING CHECKLIST**

### **✅ Setup Complete:**
- [ ] Environment variables configured
- [ ] Database migration applied
- [ ] Server running on port 3000
- [ ] Twilio account active

### **✅ API Testing:**
- [ ] Send OTP endpoint working
- [ ] Verify OTP endpoint working
- [ ] Login with OTP endpoint working
- [ ] Error handling working

### **✅ Database Testing:**
- [ ] OTP stored in database
- [ ] OTP expiration working
- [ ] OTP usage tracking working
- [ ] Cleanup functions working

### **✅ Twilio Integration:**
- [ ] SMS sent successfully
- [ ] OTP received on phone
- [ ] Error handling for failed SMS
- [ ] Rate limiting working

---

## 🚀 **READY FOR TESTING**

**Start your server and test the endpoints in Postman!**

**Base URL:** `http://localhost:3000/api/v1/auth`

**Test the complete flow:**
1. Send OTP → 2. Verify OTP → 3. Login with OTP

**Let me know the results!** 🎯 