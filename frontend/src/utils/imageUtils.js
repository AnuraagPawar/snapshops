const CATEGORY_IMAGES = {
  Electronics: "https://i.pinimg.com/736x/a1/dd/01/a1dd01a3f60676fd230f7fc0931eb912.jpg",
  Fashion: "https://www.channelengine.com/hs-fs/hubfs/Blogs/2023-09/Fashion%20ecommerce%20trends/Fashion%20ecommerce%20trends.jpg?width=1440&height=810&name=Fashion%20ecommerce%20trends.jpg",
  Home: "https://st4.depositphotos.com/4475215/41808/i/450/depositphotos_418088986-stock-photo-small-group-modern-home-appliances.jpg",
  Beauty: "https://i.pinimg.com/736x/78/a8/70/78a87018870caefad6e76678ec99a9bc.jpg",
  Sports: "https://i.pinimg.com/736x/ca/3f/10/ca3f10d46622159011d6abc55b9068fc.jpg",
  Books: "https://i.pinimg.com/736x/68/71/30/68713046829efe798dad694a65bb0d85.jpg",
  Toys: "https://i.pinimg.com/736x/cb/10/3b/cb103b295494aa726de76b12dd7cefc4.jpg",
  Automotive: "https://i.pinimg.com/736x/66/41/e3/6641e39793baf2b11f5c88ba11285473.jpg",
};

export const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1557682224-5b8590cd9ec5?auto=format&fit=crop&w=800&q=80";

export const getProductImage = (product) => {
  if (!product) return FALLBACK_IMAGE;

  if (Array.isArray(product.images) && product.images.length > 0) {
    const first = product.images[0];
    return typeof first === "string" ? first : first?.url || FALLBACK_IMAGE;
  }

  const cat =
    typeof product.category === "string"
      ? product.category
      : product.category?.name;

  if (cat && CATEGORY_IMAGES[cat]) {
    return CATEGORY_IMAGES[cat];
  }

  return FALLBACK_IMAGE;
};

export const getCategoryImage = (name) =>
  CATEGORY_IMAGES[name] || FALLBACK_IMAGE;
