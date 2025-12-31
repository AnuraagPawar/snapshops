const axios = require('axios');

async function testSort() {
    try {
        const res = await axios.get('http://localhost:5000/api/products?sort=price-asc&pageSize=5');
        console.log('--- Price Low to High ---');
        res.data.products.forEach(p => console.log(`${p.price} - ${p.name}`));

        const res2 = await axios.get('http://localhost:5000/api/products?sort=price-desc&pageSize=5');
        console.log('\n--- Price High to Low ---');
        res2.data.products.forEach(p => console.log(`${p.price} - ${p.name}`));
    } catch (err) {
        console.error(err.message);
    }
}

testSort();
