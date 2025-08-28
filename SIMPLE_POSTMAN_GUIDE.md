# 🚀 Simple Postman Guide - NO DUPLICATES!

## 🔗 **URL:** `POST http://localhost:3000/api/v1/survey-rows`

## 🔐 **Headers:**
- `Authorization: Bearer <your_jwt_token>`
- `Content-Type: multipart/form-data`

## 📋 **Form-Data Fields (ONE TIME ONLY):**

### **Required Fields:**
```
Key: household_code
Value: HH001
Type: Text

Key: date_of_visit
Value: 2024-01-15
Type: Text
```

### **Basic Info:**
```
Key: asha_id
Value: 1
Type: Text

Key: family_code
Value: F001
Type: Text

Key: individual_code
Value: I001
Type: Text

Key: individual_full_name
Value: John Doe
Type: Text

Key: state
Value: Karnataka
Type: Text

Key: district
Value: Bangalore
Type: Text

Key: taluk
Value: Bangalore North
Type: Text

Key: village_town
Value: Koramangala
Type: Text

Key: nearest_health_facility
Value: Apollo Hospital
Type: Text
```

### **Health Info:**
```
Key: anyone_sick
Value: true
Type: Text

Key: members_took_medicine_60d
Value: 3
Type: Text

Key: age
Value: 25
Type: Text

Key: gender
Value: Male
Type: Text

Key: occupation
Value: Software Engineer
Type: Text
```

### **Arrays (JSON format):**
```
Key: symptoms
Value: ["fever", "cough", "headache"]
Type: Text

Key: long_term_conditions
Value: ["diabetes"]
Type: Text

Key: antibiotic_names
Value: ["amoxicillin", "paracetamol"]
Type: Text

Key: info_sources
Value: ["Doctor or nurse", "Internet / social media"]
Type: Text

Key: topics_sought
Value: ["When to start antibiotics", "Possible side effects"]
Type: Text

Key: barriers
Value: ["Language or literacy issues", "Time constraints"]
Type: Text
```

### **Antibiotic Info:**
```
Key: advised_short_course
Value: true
Type: Text

Key: antibiotic_source
Value: Self/Relatives/Friends
Type: Text

Key: has_prescription
Value: true
Type: Text

Key: completed_course
Value: true
Type: Text

Key: stop_reason
Value: Felt better
Type: Text

Key: restarted_course
Value: false
Type: Text
```

### **Education & Behavior:**
```
Key: explained_importance
Value: true
Type: Text

Key: told_dangers
Value: true
Type: Text

Key: understands_consequence
Value: true
Type: Text

Key: side_effect_action
Value: Stop immediately and consult
Type: Text

Key: wants_health_info
Value: true
Type: Text
```

### **Treatment & Access:**
```
Key: first_place_sought_treatment
Value: Government health centre
Type: Text

Key: taken_without_doctor
Value: false
Type: Text

Key: asked_for_strong_medicine
Value: false
Type: Text

Key: frequency_self_antibiotic_use
Value: Never
Type: Text

Key: decision_factor
Value: Severity of symptoms
Type: Text

Key: unused_medicine_disposal
Value: Return to pharmacy
Type: Text

Key: pharmacy_travel_time
Value: 30–60 minutes
Type: Text

Key: ever_turned_away
Value: false
Type: Text
```

### **Optional Fields (can be empty):**
```
Key: stop_reason_other
Value: 
Type: Text

Key: side_effect_action_other
Value: 
Type: Text

Key: first_place_sought_treatment_other
Value: 
Type: Text

Key: unused_medicine_disposal_other
Value: 
Type: Text

Key: reason_turned_away
Value: 
Type: Text

Key: reason_turned_away_other
Value: 
Type: Text
```

### **Files (Optional):**
```
Key: prescription_image
Value: [Select File]
Type: File

Key: self_medicine_image
Value: [Select File]
Type: File
```

## ⚠️ **IMPORTANT:**
- **Each field name should appear ONLY ONCE**
- **Delete any duplicate field names in Postman**
- **Check your form-data tab and remove duplicates**

## 🎯 **Step by Step:**
1. Create new POST request
2. Set URL: `http://localhost:3000/api/v1/survey-rows`
3. Add Authorization header
4. Go to Body → form-data
5. Add each field EXACTLY as shown above
6. **Check for duplicates and remove them**
7. Send request

## ✅ **Expected Success Response:**
```json
{
  "success": true,
  "message": "Survey data submitted successfully",
  "data": {
    "id": 1,
    "household_code": "HH001",
    "individual_full_name": "John Doe",
    "date_of_visit": "2024-01-15",
    "created_at": "2024-01-15T10:30:00.000Z"
  }
}
```
