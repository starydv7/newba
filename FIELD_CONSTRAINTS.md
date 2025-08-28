# 📋 Field Constraints and Valid Values

## 🔒 **Constrained Fields**

### **1. antibiotic_source**
**Constraint:** `survey_rows_antibiotic_source_check`
**Valid Values:**
- `Self/Relatives/Friends`
- `Pharmacy consultation`
- `Doctor (Registered medical practitioner)`
- `Doctor (Traditional /Faith-based healer)`

### **2. gender**
**Valid Values:**
- `Male`
- `Female`
- `Other`

### **3. stop_reason**
**Valid Values:**
- `Felt better`
- `Side effects`
- `Couldn't afford more`
- `Didn't understand instructions`
- `Could not get from doctor or pharmacy`
- `Couldnot commute to the pharmacy`
- `Other`

### **4. side_effect_action**
**Valid Values:**
- `Stop immediately and consult a health worker`
- `Reduce dosage and continue`
- `Ignore and continue`
- `Switch to another antibiotic on my own`
- `Other`

### **5. first_place_sought_treatment**
**Valid Values:**
- `Government health centre`
- `Private clinic/hospital`
- `Pharmacy/chemist shop`
- `Traditional healer`
- `Home remedies`
- `Others`

### **6. frequency_self_antibiotic_use**
**Valid Values:**
- `Always`
- `Often`
- `Sometimes`
- `Rarely`
- `Never`

### **7. decision_factor**
**Valid Values:**
- `Cost of the medicine`
- `Ease of access`
- `Previous experience (worked before)`
- `Advice from trusted person`
- `Severity of symptoms`

### **8. unused_medicine_disposal**
**Valid Values:**
- `Keep them for future use`
- `Give to family/friends`
- `Return to pharmacy or clinic`
- `Throw in household garbage`
- `Other`

### **9. pharmacy_travel_time**
**Valid Values:**
- `< 30 minutes`
- `30–60 minutes`
- `1–2 hours`
- `> 2 hours`

### **10. reason_turned_away**
**Valid Values:**
- `Stock-out (no medicines available)`
- `No prescription/doctor unavailable`
- `Low health literacy levels`
- `Couldn't afford`
- `Home remedies`
- `Other`

## 📊 **Array Fields**

### **symptoms** (ARRAY)
**Valid Values:**
- `High body temperature`
- `Shivering with cold sensation`
- `Headache`
- `Pain behind the eyes`
- `Feeling very weak/tired`
- `Muscle pain`
- `Joint Pain`
- `Pain while swallowing food/water`
- `Throat irritation or pain`
- `White/yellow patches on tonsils`
- `Small red spots on the roof of mouth`
- `Painful swelling in front neck`
- `Pain in the ear`
- `Fluid coming out of ear`
- `Pain on the face`
- `Thick/yellow nasal mucus`
- `Cough with or without phlegm`
- `Difficulty in breathing`
- `Chest pain while breathing`
- `Crackling or unusual breath sounds`
- `Blood in stools`
- `Stomach ache`
- `Feeling like vomiting or actual vomiting`
- `Difficulty moving neck`
- `Confusion`
- `Low BP, fast breathing, unconsciousness`

### **long_term_conditions** (ARRAY)
**Valid Values:**
- `High BP`
- `Sugar`
- `Cancer`
- `TB`
- `Leprosy`

### **antibiotic_names** (ARRAY)
**Valid Values:** AWARE List antibiotics
- `amoxicillin`
- `paracetamol`
- `azithromycin`
- `ciprofloxacin`
- etc.

### **info_sources** (ARRAY)
**Valid Values:**
- `Community Health Worker (e.g., ASHA)`
- `Doctor or nurse`
- `Pharmacist/drug shop`
- `TV or radio programs`
- `Internet / social media`
- `Family or friends`
- `Printed materials (posters, leaflets)`
- `Other`

### **topics_sought** (ARRAY)
**Valid Values:**
- `When to start antibiotics`
- `How long to take them`
- `Possible side effects`
- `When not to use antibiotics`
- `Antibiotic resistance`
- `Other`

### **barriers** (ARRAY)
**Valid Values:**
- `Language or literacy issues`
- `Lack of internet or electricity`
- `Misinformation/conflicting advice`
- `Time constraints`

## 🔢 **Numeric Constraints**

### **age**
- **Type:** `smallint`
- **Range:** 0-150

### **members_took_medicine_60d**
- **Type:** `smallint`
- **Range:** 0-10

### **asha_id**
- **Type:** `integer`
- **Must exist in users table**

## ✅ **Boolean Fields**

All boolean fields accept:
- `true` / `false`
- `1` / `0` (converted automatically)

## 📅 **Date Fields**

### **date_of_visit**
- **Format:** `YYYY-MM-DD`
- **Example:** `2024-01-15`

## 🚨 **Common Issues**

1. **antibiotic_source**: Use full value, not just "Doctor"
2. **Arrays**: Must be valid JSON format `["item1", "item2"]`
3. **Booleans**: Use "true"/"false" strings in form-data
4. **Numbers**: Use numeric strings in form-data
5. **Dates**: Use ISO format `YYYY-MM-DD`
