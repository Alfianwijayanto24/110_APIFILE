const db =require('.../models');
async function testConnection() {
    try {
        await db.sequelize.authenticate();
        console.log('Database connected successfully.');
        
    
    }