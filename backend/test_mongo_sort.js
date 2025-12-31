const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const productSchema = new mongoose.Schema({
    price: { type: Number, required: true },
    name: String
}, { strict: false });

const Product = mongoose.model('Product', productSchema);

const testSort = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected');

        console.log('Querying with sort: { price: 1 } (ASC)');
        const productsAsc = await Product.find({})
            .sort({ price: 1 })
            .limit(5)
            .select('name price')
            .lean();

        console.log('ASC Results:');
        productsAsc.forEach(p => {
            console.log(`${p.price} - ${p.name}`);
        });

        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

testSort();
