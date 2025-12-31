require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Product = require('./models/Product');

connectDB();

const verifyData = async () => {
    try {
        const count = await Product.countDocuments();
        console.log(`Total Products: ${count}`);
        if (count > 0) {
            const sample = await Product.findOne();
            console.log('Sample Product:', sample);
        }
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

verifyData();
