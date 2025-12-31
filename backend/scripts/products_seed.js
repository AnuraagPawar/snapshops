const mongoose = require("mongoose");
const axios = require("axios");
const dotenv = require("dotenv");
dotenv.config();

const Product = require("../models/Product");
const Category = require("../models/Category");

const PEXELS_KEY = process.env.PEXELS_API_KEY;
if (!PEXELS_KEY) {
    console.error("Missing PEXELS_API_KEY in .env");
    process.exit(1);
}

const COUNT_PER_CAT = 30;

const PRODUCT_NAMES = {
    Electronics: [
        "Sony WH Headphones", "Canon Camera", "Lenovo Laptop", "ASUS Laptop", "MacBook",
        "Dell XPS", "HP Pavilion", "Logitech Mouse", "JBL Speaker", "GoPro",
        "Razer Headset", "Samsung Monitor", "AirPods", "OnePlus Buds", "Acer Laptop",
        "Nikon Camera", "Bose Headphones", "Xiaomi Tablet", "Kindle Reader", "Projector"
    ],
    Mobiles: [
        "Samsung Galaxy S24", "iPhone 15 Pro", "OnePlus 12", "Pixel 8 Pro", "Xiaomi 14",
        "Samsung Galaxy Z Fold", "iPhone 14", "Realme GT", "Vivo X100", "Nothing Phone 2",
        "Motorola Edge", "iQOO 12", "Samsung Galaxy A55", "iPhone 13", "Poco X6",
        "Redmi Note 13", "Samsung Galaxy M34", "OnePlus Nord", "Pixel 7a", "iPhone SE"
    ],
    Televisions: [
        "Samsung 55 inch 4K TV", "LG OLED TV", "Sony Bravia 65 inch", "OnePlus TV 50 inch",
        "Xiaomi Smart TV", "TCL QLED TV", "Vu GloLED TV", "Acer Google TV", "Hisense 4K TV",
        "Samsung The Frame", "LG Nanocell TV", "Sony 4K Ultra HD", "Toshiba Smart TV",
        "Panasonic 4K TV", "Sansui Smart TV", "Fire TV Stick 4K", "Apple TV 4K",
        "Chromecast with Google TV", "Roku Streaming Stick", "NVIDIA Shield TV"
    ],
    Fashion: [
        "Men Leather Jacket", "Women Summer Dress", "Blue Slim Jeans", "Casual Sneakers",
        "Formal Shoes", "Designer Handbag", "Oversized Hoodie", "Cotton Kurti",
        "Running Shoes", "Polo T-Shirt", "Crop Top", "Bomber Jacket", "Floral Skirt",
        "Denim Jacket", "Ethnic Lehenga", "Winter Sweatshirt", "Party Gown", "Slim Blazer",
        "Kurta Set", "Anarkali Dress"
    ],
    Home: [
        "Modern Sofa", "Kitchen Knife Set", "LED Desk Lamp", "Cotton Bedsheet",
        "Wooden Study Table", "Non-Stick Cookware", "Electric Kettle", "Air Purifier",
        "Ceiling Lamp", "Table Organizer", "Dinner Set", "Baby Cradle", "Vacuum Cleaner",
        "Laundry Basket", "Wall Clock", "Curtains Set", "Indoor Planter", "Decor Mirror",
        "Storage Cabinet", "Coffee Table"
    ],
    Beauty: [
        "Vitamin C Serum", "Face Moisturizer", "Aloe Vera Gel", "Eye Shadow Palette",
        "Perfume Set", "Hair Dryer", "Face Cleanser", "Beard Kit", "Makeup Brushes",
        "Face Toner", "Nail Polish Kit", "Compact Powder", "Sheet Mask", "Straightener",
        "Lipstick Combo", "Sunscreen SPF 50", "Makeup Remover", "Body Lotion",
        "Black Kajal", "Men Deodorant"
    ],
    Books: [
        "Atomic Habits", "Harry Potter Box Set", "Rich Dad Poor Dad", "Psychology of Money",
        "Lord of The Rings", "The Alchemist", "Think and Grow Rich", "Ikigai",
        "Deep Work", "Power of Habit", "Wings of Fire", "The Secret", "Two States",
        "Sapiens", "Subtle Art", "Book Thief", "Chanakya Neeti", "Mahabharata",
        "Ramayana", "Sherlock Holmes"
    ],
    Toys: [
        "Remote Control Car", "Lego", "Soft Teddy Bear", "Kids Kitchen Set", "Action Figure",
        "Doll House", "Building Blocks", "Puzzle 1000", "Baby Rattle", "Basketball Toy",
        "Toy Train", "Kids Helmet", "Magic Slate", "Mario Figurine", "Rubik Cube",
        "Bowling Pins", "Doctor Kit", "Toy Robot", "Water Gun", "Hot Wheels Set"
    ],
    Sports: [
        "Football", "Cricket Bat", "Badminton Kit", "Yoga Mat", "Running Shoes",
        "Skipping Rope", "Boxing Gloves", "Dumbbells", "Tennis Racket", "Basketball",
        "Cricket Gloves", "Water Bottle", "Resistance Bands", "Sports Shorts",
        "Cycling Helmet", "Swimming Goggles", "Goalkeeper Gloves", "Cricket Pads",
        "Sports T-Shirt", "Fitness Tracker"
    ],
    Automotive: [
        "Car Vacuum Cleaner", "Dash Camera", "Tyre Inflator", "LED Headlights",
        "Riding Gloves", "Car Mobile Holder", "Pressure Washer", "Car Wax",
        "Bike Helmet", "Parking Sensor", "Seat Covers", "Car Floor Mats", "Grip Tape",
        "Car Perfume", "GPS Tracker", "Disc Lock", "Wheel Cleaner", "Battery Charger",
        "Headlight Restore Kit", "Car Shampoo"
    ],
    Office: [
        "Ergonomic Office Chair", "Standing Desk", "Whiteboard", "Desk Organizer",
        "Paper Shredder", "Printer", "Monitor Stand", "Filing Cabinet", "Stapler Set",
        "Notebook Set", "Gel Pens Box", "Sticky Notes", "Desk Mat", "Laptop Stand",
        "Office Lamp", "Calculator", "File Folders", "Business Card Holder",
        "Conference Phone", "Projector Screen"
    ]
};

const CATEGORY_SLUGS = Object.keys(PRODUCT_NAMES).map(name => name.toLowerCase());

async function pexelsSearch(query, per_page = 30, page = 1) {
    try {
        const resp = await axios.get("https://api.pexels.com/v1/search", {
            params: { query, per_page, page },
            headers: { Authorization: PEXELS_KEY }
        });
        return resp.data.photos || [];
    } catch (err) {
        console.warn("Pexels search failed for", query, err.message);
        return [];
    }
}

async function ensureCategories() {
    const created = {};
    for (const name of Object.keys(PRODUCT_NAMES)) {
        const slug = name.toLowerCase();
        let cat = await Category.findOne({ name });
        if (!cat) cat = await Category.create({ name, slug });
        created[name] = cat._id;
    }
    return created;
}

async function seed() {
    await mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log("Connected to Mongo");

    await Product.deleteMany({});
    console.log("Cleared existing products");

    const categoryIds = await ensureCategories();
    const toInsert = [];

    for (const category of Object.keys(PRODUCT_NAMES)) {
        const names = PRODUCT_NAMES[category];

        let pool = [];
        for (const name of names) {
            const photos = await pexelsSearch(`${name} ${category}`, 15, 1);
            pool.push(...photos.map(p => p.src && (p.src.medium || p.src.large || p.src.original)).filter(Boolean));
            if (pool.length >= COUNT_PER_CAT * 2) break;
        }
        if (pool.length < COUNT_PER_CAT) {
            const catPhotos = await pexelsSearch(category, COUNT_PER_CAT, 1);
            pool.push(...catPhotos.map(p => p.src && (p.src.medium || p.src.large || p.src.original)).filter(Boolean));
        }

        pool = Array.from(new Set(pool));

        for (let i = 0; i < COUNT_PER_CAT; i++) {
            const baseName = names[i % names.length];
            const productName = `${baseName} ${i + 1}`;
            const imgUrl = pool[i % pool.length] || `https://images.unsplash.com/featured/?${encodeURIComponent(baseName)}`;

            toInsert.push({
                name: productName,
                description: `High-quality ${productName} — ${category}.`,
                price: Math.floor(Math.random() * 50000) + 499,
                originalPrice: Math.floor(Math.random() * 65000) + 999,
                category: categoryIds[category],
                brand: "SnapShop",
                images: [{ url: imgUrl }],
                countInStock: Math.floor(Math.random() * 80) + 1,
                rating: Number((3 + Math.random() * 2).toFixed(1)),
                numReviews: Math.floor(Math.random() * 2000),
                isPrime: Math.random() > 0.3,
                offers: ["10% instant discount", "Free delivery tomorrow"]
            });
        }
    }

    await Product.insertMany(toInsert);
    console.log(`Inserted ${toInsert.length} products (${COUNT_PER_CAT} per category).`);
    process.exit(0);
}

seed().catch(err => {
    console.error(err);
    process.exit(1);
});
