const { Pool } = require('pg');

// Database configuration - update these values
const pool = new Pool({
  user: 'your_username',
  host: 'localhost',
  database: 'your_database_name',
  password: 'your_password',
  port: 5432,
});

async function addUserIdColumn() {
  try {
    console.log('🔄 Adding user_id column to household_surveys table...');
    
    // Add user_id column
    await pool.query(`
      ALTER TABLE household_surveys ADD COLUMN IF NOT EXISTS user_id INTEGER;
    `);
    console.log('✅ user_id column added successfully');
    
    // Create index
    await pool.query(`
      CREATE INDEX IF NOT EXISTS idx_household_surveys_user_id ON household_surveys(user_id);
    `);
    console.log('✅ Index created successfully');
    
    // Add comment
    await pool.query(`
      COMMENT ON COLUMN household_surveys.user_id IS 'User who submitted the survey';
    `);
    console.log('✅ Comment added successfully');
    
    console.log('🎉 Database migration completed successfully!');
    
  } catch (error) {
    console.error('❌ Error adding user_id column:', error);
  } finally {
    await pool.end();
  }
}

addUserIdColumn(); 