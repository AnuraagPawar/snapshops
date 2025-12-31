import React, { useRef, useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import api from "../services/api";

const ProductCarousel = ({ title, category }) => {
    const scrollRef = useRef(null);
    const [products, setProducts] = useState([]);

    useEffect(() => {
        const loadProducts = async () => {
            try {
                const url = category ? `/products?category=${category}&pageSize=20` : `/products?pageSize=20`;
                const { data } = await api.get(url);
                setProducts(data.products || []);
            } catch (err) {
                console.error("Carousel error:", err);
                setProducts([]);
            }
        };
        loadProducts();
    }, [category]);

    const scroll = (direction) => {
        const current = scrollRef.current;
        if (current) {
            const amount = direction === "left" ? -current.offsetWidth * 0.7 : current.offsetWidth * 0.7;
            current.scrollBy({ left: amount, behavior: "smooth" });
        }
    };

    return (
        <div className="bg-white p-6 my-6 shadow-sm max-w-[1500px] mx-auto relative group">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
                <a href={`/products?category=${category || ""}`} className="text-snapshop-link text-sm font-medium hover:underline">See all deals</a>
            </div>

            <div className="relative">
                <button onClick={() => scroll("left")} className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 p-2 rounded-r shadow-md opacity-0 group-hover:opacity-100">
                    ◀
                </button>

                <div ref={scrollRef} className="flex gap-4 overflow-x-auto pb-2 pr-4 scroll-smooth" style={{ scrollSnapType: "x mandatory" }}>
                    {products.map(p => (
                        <div key={p._id} className="min-w-[220px] md:min-w-[260px] scroll-snap-align-start">
                            <ProductCard product={p} />
                        </div>
                    ))}
                </div>

                <button onClick={() => scroll("right")} className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 p-2 rounded-l shadow-md opacity-0 group-hover:opacity-100">
                    ▶
                </button>
            </div>
        </div>
    );
};

export default ProductCarousel;
