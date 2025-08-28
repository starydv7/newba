const fs = require('fs');
const path = require('path');
const database = require('./src/config/database');

async function runMigration() {
  try {
    console.log('🚀 Running OTP Migration...');
    
    // Read the migration file
    const migrationPath = path.join(__dirname, 'src/database/migrations/010_create_otp_verifications_table.sql');
    const migrationSQL = fs.readFileSync(migrationPath, 'utf8');
    
    console.log('📄 Migration file loaded');
    
    // Connect to database
    await database.connect();
    console.log('🔗 Database connected');
    
    // Execute the migration
    await database.query(migrationSQL);
    console.log('✅ Migration executed successfully');
    
    // Verify the table was created
    const checkTable = await database.query(`
      SELECT EXISTS (
        SELECT FROM information_schema.tables 
        WHERE table_name = 'otp_verifications'
      );
    `);
    
    if (checkTable.rows[0].exists) {
      console.log('✅ OTP verifications table created successfully');
    } else {
      console.log('❌ OTP verifications table was not created');
    }
    
    console.log('🎯 Migration completed!');
    
  } catch (error) {
    console.error('❌ Migration failed:', error.message);
    console.error('Stack:', error.stack);
  } finally {
    // Close database connection
    await database.close();
    process.exit(0);
  }
}

runMigration(); 