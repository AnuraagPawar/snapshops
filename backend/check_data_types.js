const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const productSchema = new mongoose.Schema({
    price: { type: Number, required: true },
    name: String
}, { strict: false });

const Product = mongoose.model('Product', productSchema);

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected');

        const products = await Product.find({}).lean();
        console.log(`Checking ${products.length} products...`);
        let badCount = 0;
        products.forEach(p => {
            if (typeof p.price !== 'number') {
                console.log(`BAD DATA: Name: ${p.name}, Price: ${p.price}, Type: ${typeof p.price}`);
                badCount++;
            }
        });
        console.log(`Found ${badCount} bad documents.`);

        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

connectDB();
