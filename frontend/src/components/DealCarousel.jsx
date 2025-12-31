import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import './DealCarousel.css';

const DealCarousel = ({ title, category }) => {
  const [deals, setDeals] = useState([]);

  useEffect(() => {
    const fetchDeals = async () => {
      try {
        let url = '/products?pageSize=10';
        if (category) url += `&category=${category}`;
        const { data } = await api.get(url);
        setDeals(data.products);
      } catch (error) {
        console.error("Error fetching deals:", error);
      }
    };
    fetchDeals();
  }, [category]);

  if (deals.length === 0) return null;

  return (
    <div className="deal-carousel-container">
      <div className="deal-header">
        <h3>{title || "Today's Deals"}</h3>
        <Link to="/products" className="see-all-link">See all deals</Link>
      </div>
      <div className="deal-list">
        {deals.map((deal) => (
          <Link key={deal._id} to={`/product/${deal._id}`} className="deal-card">
            <div className="deal-image-placeholder">
              <img src={deal.images[0]?.url} alt={deal.name} />
            </div>
            <div className="deal-info">
              <span className="deal-badge">Up to 20% off</span>
              <span className="deal-name">{deal.name}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default DealCarousel;
