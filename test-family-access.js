require('dotenv').config();
const database = require('./src/config/database');

async function testFamilyAccess() {
    try {
        await database.connect();
        
        const household_code = 'HHDWD001';
        const family_code = 'FDWD001';
        
        // Check if family exists
        const familyResult = await database.query(
            'SELECT asha_id, household_code, family_code, individual_code, individual_full_name FROM survey_rows WHERE household_code = $1 AND family_code = $2',
            [household_code, family_code]
        );
        
        console.log('=== Family Data ===');
        console.log(familyResult.rows);
        
        // Check all ASHA users
        const usersResult = await database.query(
            'SELECT id, full_name, phone_number, role FROM users WHERE role = $1 ORDER BY id',
            ['asha']
        );
        
        console.log('\n=== ASHA Users ===');
        console.log(usersResult.rows);
        
        // Test the exact query that's failing
        const testAshaId = 1; // Change this to your current ASHA ID
        const accessCheck = await database.query(
            'SELECT COUNT(*) as count FROM survey_rows WHERE household_code = $1 AND family_code = $2 AND asha_id = $3',
            [household_code, family_code, testAshaId]
        );
        
        console.log(`\n=== Access Check for ASHA ID ${testAshaId} ===`);
        console.log(`Count: ${accessCheck.rows[0].count}`);
        console.log(`Has Access: ${parseInt(accessCheck.rows[0].count) > 0}`);
        
    } catch (error) {
        console.error('Error:', error);
    } finally {
        await database.close();
    }
}

testFamilyAccess();
