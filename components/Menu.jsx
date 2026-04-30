// src/components/Menu.jsx
import React, { useState } from 'react';
import { FiStar, FiHeart, FiShoppingCart } from 'react-icons/fi';
import { GiChiliPepper, GiNoodles, GiCurryPot, GiMeat, GiBowlOfRice, GiDumpling, GiCakeSlice } from 'react-icons/gi';
import { MdIcecream, MdRestaurantMenu, MdLocalCafe } from 'react-icons/md';
import { FaUtensils, FaFire, FaDrumstickBite } from 'react-icons/fa';

function Menu() {
  const [activeCategory, setActiveCategory] = useState('all');
  
  const menuItems = [
    { 
      id: 1, 
      name: "म:म: (Momo)", 
      price: "रु 250", 
      description: "Steamed dumplings filled with spiced chicken/vegetables, served with achar", 
      category: "nepali", 
      spice: 2,
      icon: <GiDumpling />,
      popular: true
    },
    { 
      id: 2, 
      name: "चाउमिन (Chowmein)", 
      price: "रु 220", 
      description: "Stir-fried noodles with fresh vegetables and Nepali spices", 
      category: "nepali", 
      spice: 1,
      icon: <GiNoodles />,
      popular: false
    },
    { 
      id: 3, 
      name: "दाल भात (Dal Bhat)", 
      price: "रु 350", 
      description: "Traditional lentil soup with steamed rice, vegetables, and pickles", 
      category: "nepali", 
      spice: 1,
      icon: <GiBowlOfRice />,
      popular: true
    },
    { 
      id: 4, 
      name: "सेकुवा (Sekuwa)", 
      price: "रु 450", 
      description: "Marinated grilled meat (chicken/lamb) with spices", 
      category: "nepali", 
      spice: 3,
      icon: <FaDrumstickBite />,
      popular: false
    },
    { 
      id: 5, 
      name: "थुक्पा (Thukpa)", 
      price: "रु 300", 
      description: "Tibetan-style noodle soup with vegetables/meat", 
      category: "nepali", 
      spice: 2,
      icon: <GiCurryPot />,
      popular: false
    },
    { 
      id: 6, 
      name: "छोइला (Chhoila)", 
      price: "रु 400", 
      description: "Spicy grilled buffalo meat with traditional Newari spices", 
      category: "nepali", 
      spice: 3,
      icon: <FaFire />,
      popular: true
    },
    { 
      id: 7, 
      name: "अलु तामा (Alu Tama)", 
      price: "रु 280", 
      description: "Potato and bamboo shoot curry in tangy gravy", 
      category: "nepali", 
      spice: 1,
      icon: <GiCurryPot />,
      popular: false
    },
    { 
      id: 8, 
      name: "योमरी (Yomari)", 
      price: "रु 150", 
      description: "Sweet dumpling filled with molasses and sesame seeds", 
      category: "dessert", 
      spice: 0,
      icon: <GiCakeSlice />,
      popular: true
    }
  ];

  const categories = [
    { id: 'all', name: 'All Items', icon: <MdRestaurantMenu /> },
    { id: 'nepali', name: 'Nepali Specials', icon: <MdLocalCafe /> },
    { id: 'dessert', name: 'Desserts', icon: <MdIcecream /> }
  ];

  const renderSpiceLevel = (level) => {
    const peppers = [];
    for (let i = 0; i < level; i++) {
      peppers.push(<GiChiliPepper key={i} style={{ color: '#e67e22', fontSize: '0.9rem' }} />);
    }
    return peppers;
  };

  const filteredItems = activeCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="menu-section">
      <div className="menu-header">
        <h2>स्वादिलो भोजन - Our Menu</h2>
        <p>Authentic Nepali Flavors from the Himalayas</p>
      </div>

      <div className="category-buttons">
        {categories.map(cat => (
          <button
            key={cat.id}
            className={`category-btn ${activeCategory === cat.id ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat.id)}
          >
            <span className="category-icon">{cat.icon}</span>
            {cat.name}
          </button>
        ))}
      </div>

      <div className="menu-grid">
        {filteredItems.map((item) => (
          <div key={item.id} className="menu-item-card">
            <div className="menu-item-icon">
              {item.icon}
            </div>
            <div className="menu-item-info">
              <div className="menu-item-header">
                <h3>
                  {item.name}
                  {item.popular && <span className="popular-badge"><FiStar /> Popular</span>}
                </h3>
                <div className="spice-level">
                  {renderSpiceLevel(item.spice)}
                </div>
              </div>
              <p className="menu-item-desc">{item.description}</p>
              <div className="menu-item-footer">
                <span className="menu-item-price">{item.price}</span>
                <button className="order-btn">
                  <FiShoppingCart /> Order Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="offer-banner">
        <p><FiHeart /> Special Offer: Free Papad with every Dal Bhat! <FiHeart /></p>
      </div>
    </section>
  );
}

export default Menu;