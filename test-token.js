require('dotenv').config();
const jwt = require('jsonwebtoken');

const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjYsInJvbGUiOiJhc2hhIiwic2Vzc2lvbklkIjoiOThhNzVkYzgwMDM0NjU3YjdlZjE5YmMxMDM3Nzc3YTU4IiwiaWF0IjoxNzU0OTAzNTQ2LCJ0eXBlIjoiYWNjZXNzIiwiZmluZ2VycHJpbnQiOiI3Mjg5YTQ1NDJlOWEwYmRmNTU0MzRhMDczNjIyYTA0MTQ0ZmVmM2M1NWY1NWI3ZmQwMDMyNDAyOTE0NTBmM2VmIiwianRpIjoiMTM4ZTBjYTUwZTk0ZjhlYzI1NjQ4MmQ1MzU3ZTF2YmEiLCJleHAiOjE3NTQ5ODk5NDYsImF1ZCI6ImFtcnNlbnNlLXVzZXJzIiwiaXNzIjoiYW1yc2Vuc2UtYXBpIn0.NtbuHZhPA5_4V0q6ePhffkwvI0w55jPbkUoqCV24qSo";

try {
    console.log('JWT_SECRET:', process.env.JWT_SECRET ? 'SET' : 'NOT SET');
    console.log('JWT_ISSUER:', process.env.JWT_ISSUER || 'amrsense-api');
    console.log('JWT_AUDIENCE:', process.env.JWT_AUDIENCE || 'amrsense-users');
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET, {
        issuer: process.env.JWT_ISSUER || 'amrsense-api',
        audience: process.env.JWT_AUDIENCE || 'amrsense-users',
        algorithms: ['HS256']
    });
    
    console.log('Token decoded successfully:', decoded);
    console.log('User ID:', decoded.userId);
    console.log('Role:', decoded.role);
    console.log('Type:', decoded.type);
    
} catch (error) {
    console.error('Token verification failed:', error.message);
    console.error('Error name:', error.name);
}
