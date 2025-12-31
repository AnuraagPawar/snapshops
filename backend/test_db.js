require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');

console.log('Testing DB connection...');
connectDB().then(() => {
    console.log('DB Connected Successfully');
    process.exit();
}).catch(err => {
    console.error('DB Connection Failed:', err);
    process.exit(1);
});
