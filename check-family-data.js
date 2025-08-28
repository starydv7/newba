const database = require('./src/config/database');

async function checkFamilyData() {
    try {
        await database.connect();
        
        // Check the specific family
        const result = await database.query(
            'SELECT asha_id, household_code, family_code, individual_code, individual_full_name FROM survey_rows WHERE household_code = $1 AND family_code = $2',
            ['HHDWD001', 'FDWD001']
        );
        
        console.log('Family Data:');
        console.log(result.rows);
        
        // Check all ASHA users
        const usersResult = await database.query('SELECT id, full_name, phone_number FROM users WHERE role = $1', ['asha']);
        console.log('\nASHA Users:');
        console.log(usersResult.rows);
        
    } catch (error) {
        console.error('Error:', error);
    } finally {
        await database.close();
    }
}

checkFamilyData();
