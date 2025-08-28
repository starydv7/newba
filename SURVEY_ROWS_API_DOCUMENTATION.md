# Survey Rows API Documentation

## 📋 **Overview**

The Survey Rows API provides comprehensive endpoints for managing health survey data with all 60 fields from the `survey_rows` table. This API supports the complete health survey form with enhanced features like image uploads, array fields, and comprehensive analytics.

## 🔗 **Base URL**
```
http://localhost:3000/api/v1/survey-rows
```

## 🔐 **Authentication**
All endpoints require JWT authentication. Include the token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

---

## 📊 **API Endpoints**

### 1. **Submit Survey Data**
**POST** `/api/v1/survey-rows`

Submit a new survey record with all 60 fields.

#### **Request Body:**
```json
{
  "asha_id": 1,
  "household_code": "HH001",
  "family_code": "F001",
  "individual_code": "IND001",
  "individual_full_name": "Ramesh Kumar",
  "date_of_visit": "2024-01-15",
  "state": "Karnataka",
  "district": "Bangalore Rural",
  "taluk": "Devanahalli",
  "village_town": "Village A",
  "nearest_health_facility": "Primary Health Center",
  "anyone_sick": true,
  "members_took_medicine_60d": 2,
  "age": 45,
  "gender": "Male",
  "occupation": "Farmer / Cultivator",
  "symptoms": ["High body temperature", "Headache", "Muscle pain"],
  "long_term_conditions": ["High BP"],
  "advised_short_course": true,
  "antibiotic_names": ["Amoxicillin"],
  "antibiotic_source": "Doctor (Registered medical practitioner)",
  "has_prescription": true,
  "prescription_image_data": "base64_encoded_image_data",
  "prescription_image_mimetype": "image/jpeg",
  "prescription_image_size": 1024000,
  "prescription_image_original_name": "prescription.jpg",
  "self_medicine_image_data": null,
  "self_medicine_image_mimetype": null,
  "self_medicine_image_size": null,
  "self_medicine_image_original_name": null,
  "completed_course": false,
  "stop_reason": "Felt better",
  "stop_reason_other": null,
  "restarted_course": false,
  "explained_importance": true,
  "told_dangers": true,
  "understands_consequence": true,
  "side_effect_action": "Stop immediately and consult a health worker",
  "side_effect_action_other": null,
  "wants_health_info": true,
  "first_place_sought_treatment": "Government health centre",
  "first_place_sought_treatment_other": null,
  "taken_without_doctor": false,
  "asked_for_strong_medicine": false,
  "frequency_self_antibiotic_use": "Never",
  "decision_factor": "Severity of symptoms",
  "unused_medicine_disposal": "Return to pharmacy or clinic",
  "unused_medicine_disposal_other": null,
  "info_sources": ["Community Health Worker (e.g., ASHA)", "Doctor or nurse"],
  "topics_sought": ["When to start antibiotics", "How long to take them"],
  "pharmacy_travel_time": "30–60 minutes",
  "ever_turned_away": false,
  "reason_turned_away": null,
  "reason_turned_away_other": null,
  "barriers": ["Language or literacy issues", "Time constraints"]
}
```

#### **Response:**
```json
{
  "success": true,
  "message": "Survey data submitted successfully",
  "data": {
    "id": 1,
    "asha_id": 1,
    "household_code": "HH001",
    "family_code": "F001",
    "individual_code": "IND001",
    "individual_full_name": "Ramesh Kumar",
    "date_of_visit": "2024-01-15",
    "state": "Karnataka",
    "district": "Bangalore Rural",
    "taluk": "Devanahalli",
    "village_town": "Village A",
    "nearest_health_facility": "Primary Health Center",
    "anyone_sick": true,
    "members_took_medicine_60d": 2,
    "age": 45,
    "gender": "Male",
    "occupation": "Farmer / Cultivator",
    "symptoms": ["High body temperature", "Headache", "Muscle pain"],
    "long_term_conditions": ["High BP"],
    "advised_short_course": true,
    "antibiotic_names": ["Amoxicillin"],
    "antibiotic_source": "Doctor (Registered medical practitioner)",
    "has_prescription": true,
    "prescription_image_data": "base64_encoded_image_data",
    "prescription_image_mimetype": "image/jpeg",
    "prescription_image_size": 1024000,
    "prescription_image_original_name": "prescription.jpg",
    "self_medicine_image_data": null,
    "self_medicine_image_mimetype": null,
    "self_medicine_image_size": null,
    "self_medicine_image_original_name": null,
    "completed_course": false,
    "stop_reason": "Felt better",
    "stop_reason_other": null,
    "restarted_course": false,
    "explained_importance": true,
    "told_dangers": true,
    "understands_consequence": true,
    "side_effect_action": "Stop immediately and consult a health worker",
    "side_effect_action_other": null,
    "wants_health_info": true,
    "first_place_sought_treatment": "Government health centre",
    "first_place_sought_treatment_other": null,
    "taken_without_doctor": false,
    "asked_for_strong_medicine": false,
    "frequency_self_antibiotic_use": "Never",
    "decision_factor": "Severity of symptoms",
    "unused_medicine_disposal": "Return to pharmacy or clinic",
    "unused_medicine_disposal_other": null,
    "info_sources": ["Community Health Worker (e.g., ASHA)", "Doctor or nurse"],
    "topics_sought": ["When to start antibiotics", "How long to take them"],
    "pharmacy_travel_time": "30–60 minutes",
    "ever_turned_away": false,
    "reason_turned_away": null,
    "reason_turned_away_other": null,
    "barriers": ["Language or literacy issues", "Time constraints"],
    "created_at": "2024-01-15T10:30:00.000Z",
    "updated_at": "2024-01-15T10:30:00.000Z"
  }
}
```

---

### 2. **Get All Survey Data**
**GET** `/api/v1/survey-rows`

Retrieve all survey data with pagination and filtering.

#### **Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10, max: 100)
- `household_code` (optional): Filter by household code
- `asha_id` (optional): Filter by ASHA worker ID

#### **Example Request:**
```
GET /api/v1/survey-rows?page=1&limit=10&household_code=HH001
```

#### **Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "asha_id": 1,
      "household_code": "HH001",
      "family_code": "F001",
      "individual_code": "IND001",
      "individual_full_name": "Ramesh Kumar",
      "date_of_visit": "2024-01-15",
      "state": "Karnataka",
      "district": "Bangalore Rural",
      "taluk": "Devanahalli",
      "village_town": "Village A",
      "nearest_health_facility": "Primary Health Center",
      "anyone_sick": true,
      "members_took_medicine_60d": 2,
      "age": 45,
      "gender": "Male",
      "occupation": "Farmer / Cultivator",
      "symptoms": ["High body temperature", "Headache", "Muscle pain"],
      "long_term_conditions": ["High BP"],
      "advised_short_course": true,
      "antibiotic_names": ["Amoxicillin"],
      "antibiotic_source": "Doctor (Registered medical practitioner)",
      "has_prescription": true,
      "completed_course": false,
      "restarted_course": false,
      "explained_importance": true,
      "told_dangers": true,
      "understands_consequence": true,
      "wants_health_info": true,
      "taken_without_doctor": false,
      "asked_for_strong_medicine": false,
      "ever_turned_away": false,
      "created_at": "2024-01-15T10:30:00.000Z",
      "updated_at": "2024-01-15T10:30:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 1,
    "pages": 1
  }
}
```

---

### 3. **Get Survey Data by ID**
**GET** `/api/v1/survey-rows/:id`

Retrieve a specific survey record by ID.

#### **Example Request:**
```
GET /api/v1/survey-rows/1
```

#### **Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "asha_id": 1,
    "household_code": "HH001",
    "family_code": "F001",
    "individual_code": "IND001",
    "individual_full_name": "Ramesh Kumar",
    "date_of_visit": "2024-01-15",
    "state": "Karnataka",
    "district": "Bangalore Rural",
    "taluk": "Devanahalli",
    "village_town": "Village A",
    "nearest_health_facility": "Primary Health Center",
    "anyone_sick": true,
    "members_took_medicine_60d": 2,
    "age": 45,
    "gender": "Male",
    "occupation": "Farmer / Cultivator",
    "symptoms": ["High body temperature", "Headache", "Muscle pain"],
    "long_term_conditions": ["High BP"],
    "advised_short_course": true,
    "antibiotic_names": ["Amoxicillin"],
    "antibiotic_source": "Doctor (Registered medical practitioner)",
    "has_prescription": true,
    "completed_course": false,
    "restarted_course": false,
    "explained_importance": true,
    "told_dangers": true,
    "understands_consequence": true,
    "wants_health_info": true,
    "taken_without_doctor": false,
    "asked_for_strong_medicine": false,
    "ever_turned_away": false,
    "created_at": "2024-01-15T10:30:00.000Z",
    "updated_at": "2024-01-15T10:30:00.000Z"
  }
}
```

---

### 4. **Get Household Individuals**
**GET** `/api/v1/survey-rows/household/:household_code/individuals`

Get all individuals in a specific household.

#### **Example Request:**
```
GET /api/v1/survey-rows/household/HH001/individuals
```

#### **Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "individual_code": "IND001",
      "individual_full_name": "Ramesh Kumar",
      "age": 45,
      "gender": "Male",
      "occupation": "Farmer / Cultivator",
      "symptoms": ["High body temperature", "Headache", "Muscle pain"],
      "long_term_conditions": ["High BP"],
      "antibiotic_names": ["Amoxicillin"],
      "has_prescription": true,
      "completed_course": false,
      "created_at": "2024-01-15T10:30:00.000Z"
    }
  ],
  "count": 1
}
```

---

### 5. **Get Household Summary**
**GET** `/api/v1/survey-rows/household/:household_code/summary`

Get comprehensive statistics for a household.

#### **Example Request:**
```
GET /api/v1/survey-rows/household/HH001/summary
```

#### **Response:**
```json
{
  "success": true,
  "data": {
    "total_individuals": 3,
    "total_families": 2,
    "individuals_with_antibiotics": 2,
    "individuals_with_prescriptions": 1,
    "individuals_completed_course": 1,
    "avg_age": 42.3,
    "total_sick_members": 2,
    "total_medicine_users_60_days": 4
  }
}
```

---

### 6. **Get Antibiotic Users in Household**
**GET** `/api/v1/survey-rows/household/:household_code/antibiotic-users`

Get all individuals who used antibiotics in a household.

#### **Example Request:**
```
GET /api/v1/survey-rows/household/HH001/antibiotic-users
```

#### **Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "individual_code": "IND001",
      "individual_full_name": "Ramesh Kumar",
      "age": 45,
      "gender": "Male",
      "antibiotic_names": ["Amoxicillin"],
      "antibiotic_source": "Doctor (Registered medical practitioner)",
      "has_prescription": true,
      "completed_course": false,
      "stop_reason": "Felt better",
      "restarted_course": false
    }
  ],
  "count": 1
}
```

---

### 7. **Search by Symptoms**
**GET** `/api/v1/survey-rows/search/symptoms?symptom=Headache`

Search for individuals with specific symptoms.

#### **Query Parameters:**
- `symptom` (required): Symptom to search for

#### **Example Request:**
```
GET /api/v1/survey-rows/search/symptoms?symptom=Headache
```

#### **Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "household_code": "HH001",
      "individual_code": "IND001",
      "individual_full_name": "Ramesh Kumar",
      "age": 45,
      "gender": "Male",
      "symptoms": ["High body temperature", "Headache", "Muscle pain"],
      "antibiotic_names": ["Amoxicillin"],
      "has_prescription": true
    }
  ],
  "count": 1
}
```

---

### 8. **Get ASHA Worker Summary**
**GET** `/api/v1/survey-rows/asha/:asha_id/summary`

Get comprehensive statistics for an ASHA worker.

#### **Example Request:**
```
GET /api/v1/survey-rows/asha/1/summary
```

#### **Response:**
```json
{
  "success": true,
  "data": {
    "total_surveys": 25,
    "total_households": 15,
    "total_families": 20,
    "individuals_with_antibiotics": 12,
    "individuals_with_prescriptions": 8,
    "individuals_completed_course": 6,
    "avg_age": 38.5,
    "total_sick_members": 18
  }
}
```

---

### 9. **Get Antibiotic Statistics**
**GET** `/api/v1/survey-rows/statistics/antibiotics`

Get overall antibiotic usage statistics.

#### **Example Request:**
```
GET /api/v1/survey-rows/statistics/antibiotics
```

#### **Response:**
```json
{
  "success": true,
  "data": {
    "total_surveys": 100,
    "total_antibiotic_users": 45,
    "with_prescription": 30,
    "without_prescription": 15,
    "completed_course": 25,
    "incomplete_course": 20,
    "restarted_course": 8,
    "self_medication": 12,
    "asked_strong_medicine": 5
  }
}
```

---

### 10. **Get Age Group Analysis**
**GET** `/api/v1/survey-rows/statistics/age-groups`

Get antibiotic usage statistics by age groups.

#### **Example Request:**
```
GET /api/v1/survey-rows/statistics/age-groups
```

#### **Response:**
```json
{
  "success": true,
  "data": [
    {
      "age_group": "Under 18",
      "count": 15,
      "antibiotic_users": 8,
      "with_prescription": 6,
      "completed_course": 5
    },
    {
      "age_group": "18-30",
      "count": 25,
      "antibiotic_users": 12,
      "with_prescription": 10,
      "completed_course": 8
    },
    {
      "age_group": "31-50",
      "count": 35,
      "antibiotic_users": 18,
      "with_prescription": 12,
      "completed_course": 10
    },
    {
      "age_group": "51-70",
      "count": 20,
      "antibiotic_users": 5,
      "with_prescription": 4,
      "completed_course": 3
    },
    {
      "age_group": "Over 70",
      "count": 5,
      "antibiotic_users": 2,
      "with_prescription": 2,
      "completed_course": 1
    }
  ]
}
```

---

### 11. **Update Survey Data**
**PUT** `/api/v1/survey-rows/:id`

Update an existing survey record.

#### **Request Body:**
```json
{
  "age": 46,
  "symptoms": ["High body temperature", "Headache", "Muscle pain", "Joint Pain"],
  "completed_course": true
}
```

#### **Response:**
```json
{
  "success": true,
  "message": "Survey data updated successfully",
  "data": {
    "id": 1,
    "asha_id": 1,
    "household_code": "HH001",
    "family_code": "F001",
    "individual_code": "IND001",
    "individual_full_name": "Ramesh Kumar",
    "date_of_visit": "2024-01-15",
    "state": "Karnataka",
    "district": "Bangalore Rural",
    "taluk": "Devanahalli",
    "village_town": "Village A",
    "nearest_health_facility": "Primary Health Center",
    "anyone_sick": true,
    "members_took_medicine_60d": 2,
    "age": 46,
    "gender": "Male",
    "occupation": "Farmer / Cultivator",
    "symptoms": ["High body temperature", "Headache", "Muscle pain", "Joint Pain"],
    "long_term_conditions": ["High BP"],
    "advised_short_course": true,
    "antibiotic_names": ["Amoxicillin"],
    "antibiotic_source": "Doctor (Registered medical practitioner)",
    "has_prescription": true,
    "completed_course": true,
    "restarted_course": false,
    "explained_importance": true,
    "told_dangers": true,
    "understands_consequence": true,
    "wants_health_info": true,
    "taken_without_doctor": false,
    "asked_for_strong_medicine": false,
    "ever_turned_away": false,
    "created_at": "2024-01-15T10:30:00.000Z",
    "updated_at": "2024-01-15T11:45:00.000Z"
  }
}
```

---

### 12. **Delete Survey Data**
**DELETE** `/api/v1/survey-rows/:id`

Delete a survey record.

#### **Example Request:**
```
DELETE /api/v1/survey-rows/1
```

#### **Response:**
```json
{
  "success": true,
  "message": "Survey data deleted successfully"
}
```

---

## 📋 **Field Descriptions**

### **Required Fields:**
- `household_code` (text): Unique household identifier
- `date_of_visit` (date): Date of survey visit (YYYY-MM-DD format)

### **Optional Fields:**

#### **Basic Information:**
- `asha_id` (integer): ASHA worker ID
- `family_code` (text): Family identifier within household
- `individual_code` (text): Individual identifier
- `individual_full_name` (text): Full name of individual
- `age` (smallint): Age (0-150)
- `gender` (text): Gender (Male/Female/Other)
- `occupation` (text): Occupation from NFHS list

#### **Location Information:**
- `state` (text): State name
- `district` (text): District name
- `taluk` (text): Taluk name
- `village_town` (text): Village or town name
- `nearest_health_facility` (text): Nearest health facility

#### **Household Health:**
- `anyone_sick` (boolean): Is anyone sick or undergoing treatment?
- `members_took_medicine_60d` (smallint): Number of members who took medicine in last 60 days (0-10)

#### **Health Conditions:**
- `symptoms` (array): Array of symptoms
- `long_term_conditions` (array): Array of long-term conditions

#### **Antibiotic Information:**
- `advised_short_course` (boolean): Advised to take medicine for 3-5 days?
- `antibiotic_names` (array): Array of antibiotic names from AWARE list
- `antibiotic_source` (text): Source of antibiotic
- `has_prescription` (boolean): Do you have a prescription?
- `completed_course` (boolean): Did you complete the full course?
- `stop_reason` (text): Why did you stop early?
- `stop_reason_other` (text): Other reason for stopping
- `restarted_course` (boolean): Ever restarted antibiotic without consulting?

#### **Education and Awareness:**
- `explained_importance` (boolean): Did doctor explain importance of completing course?
- `told_dangers` (boolean): Told about dangers of antibiotic misuse?
- `understands_consequence` (boolean): Understand consequences of not taking full course?
- `wants_health_info` (boolean): Want to learn more about responsible antibiotic use?

#### **Behavior Patterns:**
- `side_effect_action` (text): What do you do with side effects?
- `side_effect_action_other` (text): Other side effect action
- `first_place_sought_treatment` (text): Where do you go first when sick?
- `first_place_sought_treatment_other` (text): Other first place for treatment
- `taken_without_doctor` (boolean): Ever taken medicines without consulting doctor?
- `asked_for_strong_medicine` (boolean): Ever asked for "strong medicine"?
- `frequency_self_antibiotic_use` (text): Frequency of self-antibiotic use
- `decision_factor` (text): Factor influencing medicine decision
- `unused_medicine_disposal` (text): What do you do with unused/expired antibiotics?
- `unused_medicine_disposal_other` (text): Other disposal method
- `info_sources` (array): Where do you learn about antibiotic use
- `topics_sought` (array): Topics sought information on
- `pharmacy_travel_time` (text): Distance to nearest pharmacy
- `ever_turned_away` (boolean): Ever turned away from getting antibiotics?
- `reason_turned_away` (text): Reason for being turned away
- `reason_turned_away_other` (text): Other reason for being turned away
- `barriers` (array): Barriers to health information

#### **Image Upload Fields:**
- `prescription_image_data` (bytea): Base64 encoded prescription image
- `prescription_image_mimetype` (text): MIME type of prescription image
- `prescription_image_size` (integer): Size of prescription image in bytes
- `prescription_image_original_name` (text): Original filename of prescription image
- `prescription_image_uploaded_at` (timestamp): When prescription image was uploaded
- `self_medicine_image_data` (bytea): Base64 encoded self-medication image
- `self_medicine_image_mimetype` (text): MIME type of self-medication image
- `self_medicine_image_size` (integer): Size of self-medication image in bytes
- `self_medicine_image_original_name` (text): Original filename of self-medication image
- `self_medicine_image_uploaded_at` (timestamp): When self-medication image was uploaded

#### **System Fields:**
- `created_at` (timestamp): Record creation timestamp
- `updated_at` (timestamp): Record last update timestamp

---

## 🚀 **Testing with Postman**

### **1. Authentication First:**
```
POST http://localhost:3000/api/v1/auth/send-otp
{
  "phone": "7023187422"
}
```

### **2. Verify OTP:**
```
POST http://localhost:3000/api/v1/auth/verify-otp
{
  "phone": "7023187422",
  "otp": "123456"
}
```

### **3. Submit Survey Data:**
```
POST http://localhost:3000/api/v1/survey-rows
Headers: Authorization: Bearer <your_jwt_token>
Body: (Use the comprehensive JSON example above)
```

### **4. Get All Survey Data:**
```
GET http://localhost:3000/api/v1/survey-rows?page=1&limit=10
Headers: Authorization: Bearer <your_jwt_token>
```

---

## 📊 **Database Schema**

The API works with the `survey_rows` table which has 60 fields:

```sql
CREATE TABLE survey_rows (
    id SERIAL PRIMARY KEY,
    asha_id INTEGER,
    household_code TEXT NOT NULL,
    family_code TEXT,
    individual_code TEXT,
    individual_full_name TEXT,
    date_of_visit DATE NOT NULL,
    state TEXT,
    district TEXT,
    taluk TEXT,
    village_town TEXT,
    nearest_health_facility TEXT,
    anyone_sick BOOLEAN,
    members_took_medicine_60d SMALLINT,
    age SMALLINT,
    gender TEXT,
    occupation TEXT,
    symptoms TEXT[],
    long_term_conditions TEXT[],
    advised_short_course BOOLEAN,
    antibiotic_names TEXT[],
    antibiotic_source TEXT,
    has_prescription BOOLEAN,
    prescription_image_data BYTEA,
    prescription_image_mimetype TEXT,
    prescription_image_size INTEGER,
    prescription_image_original_name TEXT,
    prescription_image_uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
    self_medicine_image_data BYTEA,
    self_medicine_image_mimetype TEXT,
    self_medicine_image_size INTEGER,
    self_medicine_image_original_name TEXT,
    self_medicine_image_uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
    completed_course BOOLEAN,
    stop_reason TEXT,
    stop_reason_other TEXT,
    restarted_course BOOLEAN,
    explained_importance BOOLEAN,
    told_dangers BOOLEAN,
    understands_consequence BOOLEAN,
    side_effect_action TEXT,
    side_effect_action_other TEXT,
    wants_health_info BOOLEAN,
    first_place_sought_treatment TEXT,
    first_place_sought_treatment_other TEXT,
    taken_without_doctor BOOLEAN,
    asked_for_strong_medicine BOOLEAN,
    frequency_self_antibiotic_use TEXT,
    decision_factor TEXT,
    unused_medicine_disposal TEXT,
    unused_medicine_disposal_other TEXT,
    info_sources TEXT[],
    topics_sought TEXT[],
    pharmacy_travel_time TEXT,
    ever_turned_away BOOLEAN,
    reason_turned_away TEXT,
    reason_turned_away_other TEXT,
    barriers TEXT[],
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL
);
```

---

## ✅ **Status Codes**

- `200` - Success
- `201` - Created
- `400` - Bad Request (validation errors)
- `401` - Unauthorized (missing or invalid token)
- `404` - Not Found
- `500` - Internal Server Error

---

## 🔧 **Error Responses**

```json
{
  "success": false,
  "message": "Validation errors",
  "errors": [
    {
      "type": "field",
      "value": "",
      "msg": "Household code is required",
      "path": "household_code",
      "location": "body"
    }
  ]
}
```

---

**🎯 The Survey Rows API is now ready for comprehensive health survey data management!**
