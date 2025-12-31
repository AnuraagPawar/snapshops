const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');
const Category = require('./models/Category');

dotenv.config();

const verifyData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected');

        const categories = await Category.find();
        console.log('Categories found:', categories.map(c => `${c.name} (${c._id})`));

        const products = await Product.find().populate('category');
        console.log(`Total Products: ${products.length}`);

        const samples = {};
        for (const p of products) {
            const catName = p.category ? p.category.name : 'Uncategorized';
            if (!samples[catName]) {
                samples[catName] = [];
            }
            if (samples[catName].length < 3) {
                samples[catName].push({
                    name: p.name,
                    image: p.images[0]?.url,
                    category: catName,
                    categoryId: p.category?._id
                });
            }
        }

        console.log('Sample Products by Category:');
        console.log(JSON.stringify(samples, null, 2));

        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

verifyData();
