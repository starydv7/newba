## Database Schema Overview

This project currently uses these main tables:

### users
- id (serial, PK)
- full_name (text, required)
- phone_number (char(10), required, unique, 10-digit only)
- abha_id (text, unique, optional)
- role (text, default 'user')
- state, district, taluk, email, badge (text)
- forms_filled_count (integer, optional)
- created_at, updated_at (timestamptz)

Constraints: UNIQUE(phone_number), UNIQUE(abha_id), CHECK 10-digit phone

---

### survey_rows (row-based; one row per individual per visit)
- id (serial, PK)
- asha_id (int, FK → users.id)
- household_code (text, required)
- family_code (text)
- individual_code (text)
- individual_full_name (text)
- date_of_visit (date, required)
- state, district, taluk, village_town, nearest_health_facility (text)
- anyone_sick (boolean)
- members_took_medicine_60d (smallint, 0–10)
- age (smallint, 0–150)
- gender (text: 'Male'|'Female'|'Other')
- occupation (text)
- symptoms, long_term_conditions (text[])
- advised_short_course (boolean)
- antibiotic_names (text[])
- antibiotic_source (text enum)
- has_prescription (boolean)
- prescription_image_* (bytea/mimetype/size/original_name/uploaded_at)
- self_medicine_image_* (bytea/mimetype/size/original_name/uploaded_at)
- completed_course (boolean)
- stop_reason, stop_reason_other (text)
- restarted_course, explained_importance, told_dangers, understands_consequence (boolean)
- side_effect_action, side_effect_action_other (text)
- wants_health_info (boolean)
- first_place_sought_treatment, first_place_sought_treatment_other (text)
- taken_without_doctor, asked_for_strong_medicine (boolean)
- frequency_self_antibiotic_use, decision_factor (text)
- unused_medicine_disposal, unused_medicine_disposal_other (text)
- info_sources, topics_sought (text[])
- pharmacy_travel_time (text)
- ever_turned_away (boolean)
- reason_turned_away, reason_turned_away_other (text)
- barriers (text[])
- created_at, updated_at (timestamptz)

Indexes: household_code, family_code, individual_code, date_of_visit, asha_id

---

### survey_follow_up (multiple follow-ups per individual)
- id (serial, PK)
- asha_id (int, FK → users.id)
- survey_row_id (int, FK → survey_rows.id, optional)
- household_code (text, required)
- family_code (text)
- individual_code (text, required)
- individual_full_name (text)
- follow_up_date (date, required)
- antibiotic_name (text)
- dose_text, frequency_text (text)
- duration_days (int > 0)
- adherence_percent (0–100), missed_doses (≥0)
- side_effects (text[]), notes (text)
- created_at, updated_at (timestamptz)

Indexes: (household_code, family_code, individual_code), follow_up_date, asha_id, survey_row_id

---

### Quick queries
- Totals
```
SELECT
  COUNT(DISTINCT household_code) AS households,
  COUNT(DISTINCT (household_code, family_code)) AS families,
  COUNT(DISTINCT (household_code, family_code, individual_code)) AS individuals
FROM survey_rows;
```

- Latest survey rows
```
SELECT id, household_code, family_code, individual_code, individual_full_name, date_of_visit
FROM survey_rows
ORDER BY created_at DESC
LIMIT 10;
```

- Follow-ups for a person
```
SELECT *
FROM survey_follow_up
WHERE household_code='HH001' AND family_code='F001' AND individual_code='IND001'
ORDER BY follow_up_date DESC;
```


