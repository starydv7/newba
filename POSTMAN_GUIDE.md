# 📋 Postman Guide for Survey API Testing

## 🔗 **Base URLs**
- **Server:** `http://localhost:3000`
- **Survey API:** `http://localhost:3000/api/v1/survey-rows`
- **Auth API:** `http://localhost:3000/api/v1/auth`

## 🔐 **Step 1: Authentication**

### **1.1 Send OTP**
```
POST http://localhost:3000/api/v1/auth/send-otp
Content-Type: application/json

{
  "phone": "7023187422"
}
```

### **1.2 Verify OTP**
```
POST http://localhost:3000/api/v1/auth/verify-otp
Content-Type: application/json

{
  "phone": "7023187422",
  "otp": "123456"
}
```

**Copy the token from response and use it in Authorization header:**
```
Authorization: Bearer <your_jwt_token>
```

## 📄 **Step 2: Submit Survey Data**

### **Method:** `POST`
### **URL:** `http://localhost:3000/api/v1/survey-rows`
### **Headers:**
- `Authorization: Bearer <your_jwt_token>`
- `Content-Type: multipart/form-data`

### **Form-Data Fields:**

#### **📋 Required Fields:**
```
household_code: HH001
date_of_visit: 2024-01-15
```

#### **📝 Text Fields:**
```
asha_id: 1
family_code: F001
individual_code: I001
individual_full_name: John Doe
state: Karnataka
district: Bangalore
taluk: Bangalore North
village_town: Koramangala
nearest_health_facility: Apollo Hospital
stop_reason: Felt better
stop_reason_other: 
side_effect_action: Stop immediately and consult
side_effect_action_other: 
first_place_sought_treatment: Government health centre
first_place_sought_treatment_other: 
frequency_self_antibiotic_use: Never
decision_factor: Severity of symptoms
unused_medicine_disposal: Return to pharmacy
unused_medicine_disposal_other: 
pharmacy_travel_time: 30–60 minutes
reason_turned_away: 
reason_turned_away_other: 
```

#### **🔢 Number Fields:**
```
members_took_medicine_60d: 3
age: 25
```

#### **✅ Boolean Fields (use "true" or "false"):**
```
anyone_sick: true
advised_short_course: true
has_prescription: true
completed_course: true
restarted_course: false
explained_importance: true
told_dangers: true
understands_consequence: true
wants_health_info: true
taken_without_doctor: false
asked_for_strong_medicine: false
ever_turned_away: false
```

#### **📋 Dropdown Fields:**
```
gender: Male
antibiotic_source: Doctor (Registered medical practitioner)
```

**Valid values for antibiotic_source:**
- `Self/Relatives/Friends`
- `Pharmacy consultation`
- `Doctor (Registered medical practitioner)`
- `Doctor (Traditional /Faith-based healer)`

#### **📊 Array Fields (JSON format):**
```
symptoms: ["fever", "cough", "headache"]
long_term_conditions: ["diabetes"]
antibiotic_names: ["amoxicillin", "paracetamol"]
info_sources: ["Doctor or nurse", "Internet / social media"]
topics_sought: ["When to start antibiotics", "Possible side effects"]
barriers: ["Language or literacy issues", "Time constraints"]
```

#### **📎 File Fields:**
```
prescription_image: [Select File] (Choose your prescription image)
self_medicine_image: [Select File] (Choose your medicine image)
```

## 🎯 **Step-by-Step Postman Setup:**

### **1. Create New Request**
- Click **"New"** → **"Request"**
- Name: `Submit Survey Data`

### **2. Configure Request**
- **Method:** `POST`
- **URL:** `http://localhost:3000/api/v1/survey-rows`

### **3. Add Headers**
- Go to **"Headers"** tab
- Add: `Authorization` = `Bearer <your_jwt_token>`

### **4. Configure Body**
- Go to **"Body"** tab
- Select **"form-data"**
- Add all fields as shown above

### **5. For File Uploads**
- Click the dropdown next to field name
- Select **"File"**
- Choose your image files

## 📋 **Sample Form-Data Structure:**

```
Key: household_code
Value: HH001
Type: Text

Key: date_of_visit
Value: 2024-01-15
Type: Text

Key: asha_id
Value: 1
Type: Text

Key: individual_full_name
Value: John Doe
Type: Text

Key: anyone_sick
Value: true
Type: Text

Key: age
Value: 25
Type: Text

Key: gender
Value: Male
Type: Text

Key: symptoms
Value: ["fever", "cough", "headache"]
Type: Text

Key: antibiotic_names
Value: ["amoxicillin", "paracetamol"]
Type: Text

Key: has_prescription
Value: true
Type: Text

Key: prescription_image
Value: [Select File]
Type: File

Key: self_medicine_image
Value: [Select File]
Type: File
```

## ✅ **Expected Response:**

```json
{
  "success": true,
  "message": "Survey data submitted successfully",
  "data": {
    "id": 1,
    "household_code": "HH001",
    "individual_full_name": "John Doe",
    "date_of_visit": "2024-01-15",
    "created_at": "2024-01-15T10:30:00.000Z",
    // ... all other fields
  }
}
```

## 🔍 **Other API Endpoints:**

### **Get All Surveys:**
```
GET http://localhost:3000/api/v1/survey-rows
Authorization: Bearer <your_jwt_token>
```

### **Get Survey by ID:**
```
GET http://localhost:3000/api/v1/survey-rows/1
Authorization: Bearer <your_jwt_token>
```

### **Get Household Summary:**
```
GET http://localhost:3000/api/v1/survey-rows/household/HH001/summary
Authorization: Bearer <your_jwt_token>
```

### **Search by Symptoms:**
```
GET http://localhost:3000/api/v1/survey-rows/search/symptoms?symptom=fever
Authorization: Bearer <your_jwt_token>
```

## 🚨 **Common Issues & Solutions:**

### **1. Validation Errors:**
- Ensure all required fields are filled
- Use correct data types (true/false for booleans, numbers for integers)
- Arrays must be in JSON format: `["item1", "item2"]`

### **2. Authentication Errors:**
- Make sure you have a valid JWT token
- Include `Authorization: Bearer <token>` header

### **3. File Upload Issues:**
- Use `multipart/form-data` content type
- Select "File" type for image fields
- Max file size: 5MB per image

### **4. Date Format:**
- Use ISO format: `YYYY-MM-DD`
- Example: `2024-01-15`

## 🎉 **Success!**
Once you get a successful response, your survey data is saved in the database with all 60 fields including uploaded images!
