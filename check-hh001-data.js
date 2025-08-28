require('dotenv').config();
const database = require('./src/config/database');

async function checkHH001Data() {
    try {
        await database.connect();
        
        const household_code = 'HH001';
        
        // Check all data for HH001 household
        const householdResult = await database.query(
            'SELECT asha_id, household_code, family_code, individual_code, individual_full_name, state, district, taluk, village_town, nearest_health_facility, created_at FROM survey_rows WHERE household_code = $1 ORDER BY family_code, individual_code',
            [household_code]
        );
        
        console.log('=== HH001 Household Data ===');
        console.log(householdResult.rows);
        
        // Check families in HH001
        const familiesResult = await database.query(
            'SELECT DISTINCT family_code, COUNT(*) as individual_count FROM survey_rows WHERE household_code = $1 GROUP BY family_code ORDER BY family_code',
            [household_code]
        );
        
        console.log('\n=== Families in HH001 ===');
        console.log(familiesResult.rows);
        
        // Check ASHA user who owns HH001
        if (householdResult.rows.length > 0) {
            const ashaId = householdResult.rows[0].asha_id;
            const ashaResult = await database.query(
                'SELECT id, full_name, phone_number, role FROM users WHERE id = $1',
                [ashaId]
            );
            
            console.log('\n=== ASHA User for HH001 ===');
            console.log(ashaResult.rows);
        }
        
    } catch (error) {
        console.error('Error:', error);
    } finally {
        await database.close();
    }
}

checkHH001Data();
