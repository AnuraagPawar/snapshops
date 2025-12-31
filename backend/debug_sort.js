const axios = require('axios');

async function debugSort() {
    try {
        const res = await axios.get('http://localhost:5000/api/products?sort=price-asc&pageSize=5');
        console.log('DEBUG INFO:', JSON.stringify(res.data._debug, null, 2));
        console.log('PRODUCTS:');
        res.data.products.forEach(p => console.log(`${p.price} - ${p.name}`));
    } catch (err) {
        console.error(err.message);
    }
}

debugSort();
