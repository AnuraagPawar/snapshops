const Product = require("../models/Product");
const Category = require("../models/Category");
const mongoose = require("mongoose");


exports.getProducts = async (req, res) => {
  try {
    const pageSize = Number(req.query.pageSize) || 30;
    const page = Number(req.query.page) || 1;

    let query = {};

    console.log("DEBUG: getProducts query params:", req.query);

    if (req.query.keyword) {
      query.$text = { $search: req.query.keyword };
    }

    if (req.query.category && req.query.category !== "All") {
      const catInput = req.query.category.toLowerCase();

      if (mongoose.Types.ObjectId.isValid(catInput)) {
        query.category = catInput;
      } else {
        const CATEGORY_MAP = {
          electronics: "Electronics",
          fashion: "Fashion",
          home: "Home",
          beauty: "Beauty",
          sports: "Sports",
          books: "Books",
          toys: "Toys",
          automotive: "Automotive",
          mobiles: "Mobiles",
          minitv: "Televisions",
          sell: "Office",
          "best-sellers": null,
          "today-deals": null,
          prime: null
        };

        const mapped = CATEGORY_MAP[catInput];

        if (mapped) {
          const categoryNameRegex = new RegExp(`^${mapped}$`, "i");
          const catDoc = await Category.findOne({ name: categoryNameRegex });

          if (catDoc) {
            query.category = catDoc._id;
          }
        }

        if (!mapped) {
          if (catInput === "best-sellers") {
            query.numReviews = { $gte: 300 };
          }


          if (catInput === "prime") {
            query.isPrime = true;
          }

          if (catInput === "today-deals") {
            query.$expr = { $lt: ["$price", "$originalPrice"] };
          }
        }
      }
    }

    if (req.query.min || req.query.max) {
      query.price = {};
      if (req.query.min) query.price.$gte = Number(req.query.min);
      if (req.query.max) query.price.$lte = Number(req.query.max);
    }


    let sort = {};
    if (req.query.sort) {
      switch (req.query.sort) {
        case "price-asc":
          sort = { price: 1 };
          break;
        case "price-desc":
          sort = { price: -1 };
          break;
        case "rating":
          sort = { rating: -1 };
          break;
        case "newest":
          sort = { _id: -1 };
          break;
        default:
          sort = { _id: -1 };
      }
    } else {
      sort = { _id: -1 };
    }


    const count = await Product.countDocuments(query);

    const products = await Product.find(query)
      .populate("category")
      .sort(sort)
      .lean()
      .skip(pageSize * (page - 1))
      .limit(pageSize);

    res.json({
      products,
      page,
      pages: Math.ceil(count / pageSize),
      _debug: {
        sort,
        query,
        receivedSort: req.query.sort
      }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate("category");
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
