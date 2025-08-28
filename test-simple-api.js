const axios = require('axios');

const testAPI = async () => {
    try {
        console.log('🧪 Testing API with correct data...\n');

        // First, get a token
        const authResponse = await axios.post('http://localhost:3000/api/v1/auth/verify-otp', {
            phone: '7023187422',
            otp: '123456'
        });

        const token = authResponse.data.token;
        console.log('✅ Got token:', token.substring(0, 20) + '...');

        // Test the survey API
        const formData = new FormData();
        
        // Required fields
        formData.append('household_code', 'HH001');
        formData.append('date_of_visit', '2024-01-15');
        
        // Optional fields
        formData.append('asha_id', '1');
        formData.append('family_code', 'F001');
        formData.append('individual_code', 'I001');
        formData.append('individual_full_name', 'John Doe');
        formData.append('state', 'Karnataka');
        formData.append('district', 'Bangalore');
        formData.append('taluk', 'Bangalore North');
        formData.append('village_town', 'Koramangala');
        formData.append('nearest_health_facility', 'Apollo Hospital');
        formData.append('anyone_sick', 'true');
        formData.append('members_took_medicine_60d', '3');
        formData.append('age', '25');
        formData.append('gender', 'Male');
        formData.append('occupation', 'Software Engineer');
        formData.append('symptoms', '["fever", "cough", "headache"]');
        formData.append('long_term_conditions', '["diabetes"]');
        formData.append('advised_short_course', 'true');
        formData.append('antibiotic_names', '["amoxicillin", "paracetamol"]');
        formData.append('antibiotic_source', 'Self/Relatives/Friends');
        formData.append('has_prescription', 'true');
        formData.append('completed_course', 'true');
        formData.append('stop_reason', 'Felt better');
        formData.append('restarted_course', 'false');
        formData.append('explained_importance', 'true');
        formData.append('told_dangers', 'true');
        formData.append('understands_consequence', 'true');
        formData.append('side_effect_action', 'Stop immediately and consult');
        formData.append('wants_health_info', 'true');
        formData.append('first_place_sought_treatment', 'Government health centre');
        formData.append('taken_without_doctor', 'false');
        formData.append('asked_for_strong_medicine', 'false');
        formData.append('frequency_self_antibiotic_use', 'Never');
        formData.append('decision_factor', 'Severity of symptoms');
        formData.append('unused_medicine_disposal', 'Return to pharmacy');
        formData.append('info_sources', '["Doctor or nurse", "Internet / social media"]');
        formData.append('topics_sought', '["When to start antibiotics", "Possible side effects"]');
        formData.append('pharmacy_travel_time', '30–60 minutes');
        formData.append('ever_turned_away', 'false');
        formData.append('barriers', '["Language or literacy issues", "Time constraints"]');

        const response = await axios.post('http://localhost:3000/api/v1/survey-rows', formData, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'multipart/form-data'
            }
        });

        console.log('✅ API call successful!');
        console.log('Response:', response.data);

    } catch (error) {
        console.error('❌ API call failed:');
        if (error.response) {
            console.error('Status:', error.response.status);
            console.error('Data:', error.response.data);
        } else {
            console.error('Error:', error.message);
        }
    }
};

testAPI();
