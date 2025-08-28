const axios = require('axios');

const BASE_URL = 'http://localhost:3000/api/v1';
let authToken = '';

// Sample survey data
const sampleSurveyData = {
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
  "prescription_image_data": null,
  "prescription_image_mimetype": null,
  "prescription_image_size": null,
  "prescription_image_original_name": null,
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
};

// Helper function to make authenticated requests
const makeAuthRequest = async (method, url, data = null) => {
  const config = {
    method,
    url: `${BASE_URL}${url}`,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${authToken}`
    }
  };
  
  if (data) {
    config.data = data;
  }
  
  return axios(config);
};

// Test authentication
const testAuthentication = async () => {
  console.log('\n🔐 Testing Authentication...');
  
  try {
    // Send OTP
    console.log('1. Sending OTP...');
    const otpResponse = await axios.post(`${BASE_URL}/auth/send-otp`, {
      phone: '7023187422'
    });
    console.log('✅ OTP sent successfully');
    
    // Verify OTP (using test OTP)
    console.log('2. Verifying OTP...');
    const verifyResponse = await axios.post(`${BASE_URL}/auth/verify-otp`, {
      phone: '7023187422',
      otp: '123456'
    });
    
    authToken = verifyResponse.data.data.token;
    console.log('✅ Authentication successful');
    console.log(`Token: ${authToken.substring(0, 20)}...`);
    
  } catch (error) {
    console.error('❌ Authentication failed:', error.response?.data || error.message);
    throw error;
  }
};

// Test survey data submission
const testSubmitSurveyData = async () => {
  console.log('\n📝 Testing Survey Data Submission...');
  
  try {
    const response = await makeAuthRequest('POST', '/survey-rows', sampleSurveyData);
    console.log('✅ Survey data submitted successfully');
    console.log(`Survey ID: ${response.data.data.id}`);
    return response.data.data.id;
  } catch (error) {
    console.error('❌ Survey data submission failed:', error.response?.data || error.message);
    throw error;
  }
};

// Test get all survey data
const testGetAllSurveyData = async () => {
  console.log('\n📊 Testing Get All Survey Data...');
  
  try {
    const response = await makeAuthRequest('GET', '/survey-rows?page=1&limit=10');
    console.log('✅ Retrieved all survey data successfully');
    console.log(`Total records: ${response.data.pagination.total}`);
    return response.data.data;
  } catch (error) {
    console.error('❌ Get all survey data failed:', error.response?.data || error.message);
    throw error;
  }
};

// Test get survey data by ID
const testGetSurveyDataById = async (surveyId) => {
  console.log('\n🔍 Testing Get Survey Data by ID...');
  
  try {
    const response = await makeAuthRequest('GET', `/survey-rows/${surveyId}`);
    console.log('✅ Retrieved survey data by ID successfully');
    console.log(`Individual: ${response.data.data.individual_full_name}`);
    return response.data.data;
  } catch (error) {
    console.error('❌ Get survey data by ID failed:', error.response?.data || error.message);
    throw error;
  }
};

// Test get household individuals
const testGetHouseholdIndividuals = async () => {
  console.log('\n👥 Testing Get Household Individuals...');
  
  try {
    const response = await makeAuthRequest('GET', '/survey-rows/household/HH001/individuals');
    console.log('✅ Retrieved household individuals successfully');
    console.log(`Individuals count: ${response.data.count}`);
    return response.data.data;
  } catch (error) {
    console.error('❌ Get household individuals failed:', error.response?.data || error.message);
    throw error;
  }
};

// Test get household summary
const testGetHouseholdSummary = async () => {
  console.log('\n📈 Testing Get Household Summary...');
  
  try {
    const response = await makeAuthRequest('GET', '/survey-rows/household/HH001/summary');
    console.log('✅ Retrieved household summary successfully');
    console.log(`Total individuals: ${response.data.data.total_individuals}`);
    console.log(`Average age: ${response.data.data.avg_age}`);
    return response.data.data;
  } catch (error) {
    console.error('❌ Get household summary failed:', error.response?.data || error.message);
    throw error;
  }
};

// Test get antibiotic users
const testGetAntibioticUsers = async () => {
  console.log('\n💊 Testing Get Antibiotic Users...');
  
  try {
    const response = await makeAuthRequest('GET', '/survey-rows/household/HH001/antibiotic-users');
    console.log('✅ Retrieved antibiotic users successfully');
    console.log(`Antibiotic users count: ${response.data.count}`);
    return response.data.data;
  } catch (error) {
    console.error('❌ Get antibiotic users failed:', error.response?.data || error.message);
    throw error;
  }
};

// Test search by symptoms
const testSearchBySymptoms = async () => {
  console.log('\n🔍 Testing Search by Symptoms...');
  
  try {
    const response = await makeAuthRequest('GET', '/survey-rows/search/symptoms?symptom=Headache');
    console.log('✅ Search by symptoms successful');
    console.log(`Results count: ${response.data.count}`);
    return response.data.data;
  } catch (error) {
    console.error('❌ Search by symptoms failed:', error.response?.data || error.message);
    throw error;
  }
};

// Test get ASHA worker summary
const testGetAshaWorkerSummary = async () => {
  console.log('\n👩‍⚕️ Testing Get ASHA Worker Summary...');
  
  try {
    const response = await makeAuthRequest('GET', '/survey-rows/asha/1/summary');
    console.log('✅ Retrieved ASHA worker summary successfully');
    console.log(`Total surveys: ${response.data.data.total_surveys}`);
    return response.data.data;
  } catch (error) {
    console.error('❌ Get ASHA worker summary failed:', error.response?.data || error.message);
    throw error;
  }
};

// Test get antibiotic statistics
const testGetAntibioticStatistics = async () => {
  console.log('\n📊 Testing Get Antibiotic Statistics...');
  
  try {
    const response = await makeAuthRequest('GET', '/survey-rows/statistics/antibiotics');
    console.log('✅ Retrieved antibiotic statistics successfully');
    console.log(`Total surveys: ${response.data.data.total_surveys}`);
    console.log(`Antibiotic users: ${response.data.data.total_antibiotic_users}`);
    return response.data.data;
  } catch (error) {
    console.error('❌ Get antibiotic statistics failed:', error.response?.data || error.message);
    throw error;
  }
};

// Test get age group analysis
const testGetAgeGroupAnalysis = async () => {
  console.log('\n📊 Testing Get Age Group Analysis...');
  
  try {
    const response = await makeAuthRequest('GET', '/survey-rows/statistics/age-groups');
    console.log('✅ Retrieved age group analysis successfully');
    console.log(`Age groups: ${response.data.data.length}`);
    return response.data.data;
  } catch (error) {
    console.error('❌ Get age group analysis failed:', error.response?.data || error.message);
    throw error;
  }
};

// Test update survey data
const testUpdateSurveyData = async (surveyId) => {
  console.log('\n✏️ Testing Update Survey Data...');
  
  try {
    const updateData = {
      age: 46,
      symptoms: ["High body temperature", "Headache", "Muscle pain", "Joint Pain"],
      completed_course: true
    };
    
    const response = await makeAuthRequest('PUT', `/survey-rows/${surveyId}`, updateData);
    console.log('✅ Survey data updated successfully');
    console.log(`Updated age: ${response.data.data.age}`);
    return response.data.data;
  } catch (error) {
    console.error('❌ Update survey data failed:', error.response?.data || error.message);
    throw error;
  }
};

// Test delete survey data
const testDeleteSurveyData = async (surveyId) => {
  console.log('\n🗑️ Testing Delete Survey Data...');
  
  try {
    const response = await makeAuthRequest('DELETE', `/survey-rows/${surveyId}`);
    console.log('✅ Survey data deleted successfully');
    return response.data;
  } catch (error) {
    console.error('❌ Delete survey data failed:', error.response?.data || error.message);
    throw error;
  }
};

// Main test function
const runAllTests = async () => {
  console.log('🚀 Starting Survey Rows API Tests...');
  
  try {
    // Test authentication
    await testAuthentication();
    
    // Test survey data submission
    const surveyId = await testSubmitSurveyData();
    
    // Test get all survey data
    await testGetAllSurveyData();
    
    // Test get survey data by ID
    await testGetSurveyDataById(surveyId);
    
    // Test get household individuals
    await testGetHouseholdIndividuals();
    
    // Test get household summary
    await testGetHouseholdSummary();
    
    // Test get antibiotic users
    await testGetAntibioticUsers();
    
    // Test search by symptoms
    await testSearchBySymptoms();
    
    // Test get ASHA worker summary
    await testGetAshaWorkerSummary();
    
    // Test get antibiotic statistics
    await testGetAntibioticStatistics();
    
    // Test get age group analysis
    await testGetAgeGroupAnalysis();
    
    // Test update survey data
    await testUpdateSurveyData(surveyId);
    
    // Test delete survey data
    await testDeleteSurveyData(surveyId);
    
    console.log('\n🎉 All tests completed successfully!');
    
  } catch (error) {
    console.error('\n❌ Test suite failed:', error.message);
    process.exit(1);
  }
};

// Run tests if this file is executed directly
if (require.main === module) {
  runAllTests();
}

module.exports = {
  testAuthentication,
  testSubmitSurveyData,
  testGetAllSurveyData,
  testGetSurveyDataById,
  testGetHouseholdIndividuals,
  testGetHouseholdSummary,
  testGetAntibioticUsers,
  testSearchBySymptoms,
  testGetAshaWorkerSummary,
  testGetAntibioticStatistics,
  testGetAgeGroupAnalysis,
  testUpdateSurveyData,
  testDeleteSurveyData,
  runAllTests
};
