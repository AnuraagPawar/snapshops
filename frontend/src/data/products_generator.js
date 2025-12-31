const categories = {
    Electronics: "6920b0461e24f3378c72815f",
    Fashion: "6920b0461e24f3378c728161",
    Home: "6920b0461e24f3378c728163",
    Books: "6920b0461e24f3378c728165",
    Toys: "6920b0461e24f3378c728167",
    Beauty: "6920b0461e24f3378c728169",
    Sports: "6920b0461e24f3378c72816c",
    Automotive: "6920b0461e24f3378c72816f",
};

const images = {
    Electronics: [
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
        "https://images.unsplash.com/photo-1510557880182-3d4d3c3d1730",
        "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
    ],
    Fashion: [
        "https://images.unsplash.com/photo-1521334884684-d80222895322",
        "https://images.unsplash.com/photo-1521572267360-ee0c2909a1f0",
        "https://images.unsplash.com/photo-1520975698519-59c37a52d4ab",
    ],
    Home: [
        "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
        "https://images.unsplash.com/photo-1493666438817-866a91353ca9",
        "https://images.unsplash.com/photo-1507668077129-56e32842fceb",
    ],
    Books: [
        "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f",
        "https://images.unsplash.com/photo-1528207776546-365bb710ee93",
        "https://images.unsplash.com/photo-1512820790803-83ca734da794",
    ],
    Beauty: [
        "https://images.unsplash.com/photo-1526045612212-70caf35c14df",
        "https://images.unsplash.com/photo-1500835556837-99ac94a94552",
        "https://images.unsplash.com/photo-1522336572468-97b06e8ef143",
    ],
    Toys: [
        "https://images.unsplash.com/photo-1601758064131-4d20b06c92d9",
        "https://images.unsplash.com/photo-1610484826961-998c837ab663",
        "https://images.unsplash.com/photo-1587301468301-4901a2a620b9",
    ],
    Sports: [
        "https://images.unsplash.com/photo-1517649763962-0c623066013b",
        "https://images.unsplash.com/photo-1519869325930-281384150729",
        "https://images.unsplash.com/photo-1512173143600-04d85ec7c537",
    ],
    Automotive: [
        "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf",
        "https://images.unsplash.com/photo-1549921296-3ec93abae8a8",
        "https://images.unsplash.com/photo-1517948430535-1fa0c41e42b8",
    ],
};

function rand(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

module.exports = function generateProducts() {
    const items = [];

    function add(name, category, price) {
        items.push({
            name,
            description: `High quality ${name}`,
            price,
            brand: "SnapBrand",
            category: categories[category],
            images: [{ url: rand(images[category]) }],
            countInStock: Math.floor(Math.random() * 40) + 10,
            rating: (Math.random() * 5).toFixed(1),
            numReviews: Math.floor(Math.random() * 300) + 20,
        });
    }

    add("Smartphone Pro Max", "Electronics", 49999);
    add("Laptop Ultra 15", "Electronics", 74999);
    add("Bluetooth Earbuds", "Electronics", 1999);

    add("Men's Winter Jacket", "Fashion", 1599);
    add("Women's Handbag Premium", "Fashion", 1299);

    add("LED Table Lamp", "Home", 899);
    add("Modern Sofa Mini", "Home", 29999);

    add("Face Serum Glow", "Beauty", 599);
    add("Moisturizer Cream Pro", "Beauty", 699);

    add("Remote Car Drift", "Toys", 1299);


    add("Learn JavaScript Book", "Books", 399);

    add("Cricket Bat Pro Edition", "Sports", 1499);

    add("Car Tire Polish", "Automotive", 299);

    return items;
};
