const database = require('./src/config/database');

const testDatabaseInsert = async () => {
    try {
        console.log('🧪 Testing database insert...\n');

        // Test data
        const testData = {
            asha_id: 1,
            household_code: 'TEST001',
            family_code: 'F001',
            individual_code: 'I001',
            individual_full_name: 'Test User',
            date_of_visit: '2024-01-15',
            state: 'Karnataka',
            district: 'Bangalore',
            taluk: 'Bangalore North',
            village_town: 'Test Village',
            nearest_health_facility: 'Test Hospital',
            anyone_sick: true,
            members_took_medicine_60d: 2,
            age: 30,
            gender: 'Male',
            occupation: 'Software Engineer',
            symptoms: ['fever', 'cough'],
            long_term_conditions: ['diabetes'],
            advised_short_course: true,
            antibiotic_names: ['amoxicillin'],
            antibiotic_source: 'Doctor (Registered medical practitioner)',
            has_prescription: true,
            prescription_image_data: null,
            prescription_image_mimetype: null,
            prescription_image_size: null,
            prescription_image_original_name: null,
            self_medicine_image_data: null,
            self_medicine_image_mimetype: null,
            self_medicine_image_size: null,
            self_medicine_image_original_name: null,
            completed_course: true,
            stop_reason: 'Felt better',
            stop_reason_other: null,
            restarted_course: false,
            explained_importance: true,
            told_dangers: true,
            understands_consequence: true,
            side_effect_action: 'Stop immediately and consult',
            side_effect_action_other: null,
            wants_health_info: true,
            first_place_sought_treatment: 'Government health centre',
            first_place_sought_treatment_other: null,
            taken_without_doctor: false,
            asked_for_strong_medicine: false,
            frequency_self_antibiotic_use: 'Never',
            decision_factor: 'Severity of symptoms',
            unused_medicine_disposal: 'Return to pharmacy',
            unused_medicine_disposal_other: null,
            info_sources: ['Doctor or nurse'],
            topics_sought: ['When to start antibiotics'],
            pharmacy_travel_time: '30–60 minutes',
            ever_turned_away: false,
            reason_turned_away: null,
            reason_turned_away_other: null,
            barriers: ['Language or literacy issues']
        };

        // Insert query
        const query = `
            INSERT INTO survey_rows (
                asha_id, household_code, family_code, individual_code, individual_full_name,
                date_of_visit, state, district, taluk, village_town, nearest_health_facility,
                anyone_sick, members_took_medicine_60d, age, gender, occupation, symptoms,
                long_term_conditions, advised_short_course, antibiotic_names, antibiotic_source,
                has_prescription, prescription_image_data, prescription_image_mimetype,
                prescription_image_size, prescription_image_original_name,
                self_medicine_image_data, self_medicine_image_mimetype, self_medicine_image_size,
                self_medicine_image_original_name, completed_course, stop_reason, stop_reason_other,
                restarted_course, explained_importance, told_dangers, understands_consequence,
                side_effect_action, side_effect_action_other, wants_health_info,
                first_place_sought_treatment, first_place_sought_treatment_other,
                taken_without_doctor, asked_for_strong_medicine, frequency_self_antibiotic_use,
                decision_factor, unused_medicine_disposal, unused_medicine_disposal_other,
                info_sources, topics_sought, pharmacy_travel_time, ever_turned_away,
                reason_turned_away, reason_turned_away_other, barriers
            ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20, $21, $22, $23, $24, $25, $26, $27, $28, $29, $30, $31, $32, $33, $34, $35, $36, $37, $38, $39, $40, $41, $42, $43, $44, $45, $46, $47, $48, $49, $50, $51, $52, $53, $54, $55)
            RETURNING *
        `;

        const values = [
            testData.asha_id, testData.household_code, testData.family_code, testData.individual_code, testData.individual_full_name,
            testData.date_of_visit, testData.state, testData.district, testData.taluk, testData.village_town, testData.nearest_health_facility,
            testData.anyone_sick, testData.members_took_medicine_60d, testData.age, testData.gender, testData.occupation, testData.symptoms,
            testData.long_term_conditions, testData.advised_short_course, testData.antibiotic_names, testData.antibiotic_source,
            testData.has_prescription, testData.prescription_image_data, testData.prescription_image_mimetype,
            testData.prescription_image_size, testData.prescription_image_original_name,
            testData.self_medicine_image_data, testData.self_medicine_image_mimetype, testData.self_medicine_image_size,
            testData.self_medicine_image_original_name, testData.completed_course, testData.stop_reason, testData.stop_reason_other,
            testData.restarted_course, testData.explained_importance, testData.told_dangers, testData.understands_consequence,
            testData.side_effect_action, testData.side_effect_action_other, testData.wants_health_info,
            testData.first_place_sought_treatment, testData.first_place_sought_treatment_other,
            testData.taken_without_doctor, testData.asked_for_strong_medicine, testData.frequency_self_antibiotic_use,
            testData.decision_factor, testData.unused_medicine_disposal, testData.unused_medicine_disposal_other,
            testData.info_sources, testData.topics_sought, testData.pharmacy_travel_time, testData.ever_turned_away,
            testData.reason_turned_away, testData.reason_turned_away_other, testData.barriers
        ];

        console.log(`Columns in INSERT: ${query.match(/INSERT INTO survey_rows \(([^)]+)\)/)[1].split(',').length}`);
        console.log(`Values in VALUES: ${values.length}`);
        console.log(`Placeholders in VALUES: ${(query.match(/VALUES \(([^)]+)\)/)[1].match(/\$/g) || []).length}`);

        // Test the insert
        const result = await database.query(query, values);
        
        console.log('✅ Database insert successful!');
        console.log('Inserted record:', result.rows[0]);

        // Clean up - delete the test record
        await database.query('DELETE FROM survey_rows WHERE household_code = $1', ['TEST001']);
        console.log('🧹 Test record cleaned up');

    } catch (error) {
        console.error('❌ Database insert failed:', error.message);
        console.error('Error details:', error);
    } finally {
        process.exit(0);
    }
};

testDatabaseInsert();
