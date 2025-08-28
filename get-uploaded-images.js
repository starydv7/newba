require('dotenv').config();
const database = require('./src/config/database');
const fs = require('fs').promises;
const path = require('path');

async function getUploadedImages() {
    try {
        await database.connect();
        console.log('Connected to database');

        // Get the latest survey data with images
        const query = `
            SELECT id, household_code, individual_full_name, 
                   prescription_image_data, prescription_image_mimetype, prescription_image_original_name,
                   self_medicine_image_data, self_medicine_image_mimetype, self_medicine_image_original_name,
                   created_at
            FROM survey_rows 
            WHERE prescription_image_data IS NOT NULL OR self_medicine_image_data IS NOT NULL
            ORDER BY created_at DESC 
            LIMIT 5
        `;

        const result = await database.query(query);
        
        if (result.rows.length === 0) {
            console.log('No images found in database');
            return;
        }

        console.log(`Found ${result.rows.length} survey records with images`);

        // Create images directory if it doesn't exist
        const imagesDir = path.join(__dirname, 'extracted_images');
        await fs.mkdir(imagesDir, { recursive: true });

        for (const row of result.rows) {
            console.log(`\nProcessing survey ID: ${row.id}`);
            console.log(`Household: ${row.household_code}, Individual: ${row.individual_full_name}`);

            // Save prescription image if exists
            if (row.prescription_image_data) {
                const prescriptionExt = row.prescription_image_mimetype.split('/')[1] || 'png';
                const prescriptionFilename = `prescription_${row.id}_${row.household_code}.${prescriptionExt}`;
                const prescriptionPath = path.join(imagesDir, prescriptionFilename);
                
                await fs.writeFile(prescriptionPath, row.prescription_image_data);
                console.log(`✅ Prescription image saved: ${prescriptionFilename}`);
            }

            // Save self medicine image if exists
            if (row.self_medicine_image_data) {
                const selfMedicineExt = row.self_medicine_image_mimetype.split('/')[1] || 'png';
                const selfMedicineFilename = `self_medicine_${row.id}_${row.household_code}.${selfMedicineExt}`;
                const selfMedicinePath = path.join(imagesDir, selfMedicineFilename);
                
                await fs.writeFile(selfMedicinePath, row.self_medicine_image_data);
                console.log(`✅ Self medicine image saved: ${selfMedicineFilename}`);
            }
        }

        console.log(`\n🎉 All images extracted to: ${imagesDir}`);

    } catch (error) {
        console.error('Error:', error.message);
    } finally {
        await database.end();
    }
}

getUploadedImages();
