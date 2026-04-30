// src/components/Menu.jsx
import React, { useState } from 'react';
import {
  FiStar,
  FiHeart,
  FiShoppingCart,
  FiX,
  FiBookOpen,
  FiSun,
  FiDroplet
} from 'react-icons/fi';

function Menu() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedItem, setSelectedItem] = useState(null);
  const [orderQuantity, setOrderQuantity] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [orderSuccessMessage, setOrderSuccessMessage] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState('pickup');
  const [orderError, setOrderError] = useState('');
  const deliveryCharge = deliveryMethod === 'home-delivery' ? 50 : 0;
  const itemTotal = selectedItem ? selectedItem.price * orderQuantity : 0;
  const finalTotal = itemTotal + deliveryCharge;

  const menuItems = [
    { 
      id: 1, 
      name: "म:म: (Momo)", 
      price: 250, 
      priceText: "रु 250", 
      description: "Steamed dumplings filled with spiced chicken/vegetables, served with achar", 
      category: "nepali", 
      spice: 2,
      image: "/menu_items/momo.png",
      popular: true
    },
    { 
      id: 2, 
      name: "चाउमिन (Chowmein)", 
      price: 220, 
      priceText: "रु 220", 
      description: "Stir-fried noodles with fresh vegetables and Nepali spices", 
      category: "nepali", 
      spice: 1,
      image: "/menu_items/chowmin.png",
      popular: false
    },
    { 
      id: 3, 
      name: "दाल भात (Dal Bhat)", 
      price: 350, 
      priceText: "रु 350", 
      description: "Traditional lentil soup with steamed rice, vegetables, and pickles", 
      category: "nepali", 
      spice: 1,
      image: "/menu_items/dalbhat.png",
      popular: true
    },
    { 
      id: 4, 
      name: "सेकुवा (Sekuwa)", 
      price: 450, 
      priceText: "रु 450", 
      description: "Marinated grilled meat (chicken/lamb) with spices", 
      category: "nepali", 
      spice: 3,
      image: "/menu_items/sekwa.png",
      popular: false
    },
    { 
      id: 5, 
      name: "थुक्पा (Thukpa)", 
      price: 300, 
      priceText: "रु 300", 
      description: "Tibetan-style noodle soup with vegetables/meat", 
      category: "nepali", 
      spice: 2,
      image: "/menu_items/thukpa.png",
      popular: false
    },
    { 
      id: 6, 
      name: "छोइला (Chhoila)", 
      price: 400, 
      priceText: "रु 400", 
      description: "Spicy grilled buffalo meat with traditional Newari spices", 
      category: "nepali", 
      spice: 3,
      image: "/menu_items/choila.png",
      popular: true
    },
    { 
      id: 7, 
      name: "Chana Anda", 
      price: 280, 
      priceText: "रु 280", 
      description: "Chana Anda is a popular, protein-packed comfort food", 
      category: "nepali", 
      spice: 1,
      image: "/menu_items/chanaanda.png",
      popular: false
    },
    { 
      id: 8, 
      name: "Roti Sabji", 
      price: 150, 
      priceText: "रु 350", 
      description: "comfort meal consisting of soft whole-wheat flatbread (Roti) paired with a flavorful vegetable dish (Sabji)", 
      category: "nepali", 
      spice: 0,
      image: "/menu_items/rotisabji.png",
      popular: true
    },
    {
      id: 9,
      name: "Cupcake",
      price: 150,
      priceText: "रु 150",
      description: "Soft vanilla cupcake topped with creamy frosting and a lightly sweet finish.",
      category: "dessert",
      spice: 0,
      image: "/menu_items/cup_cake.png",
      popular: true
    },
    {
      id: 10,
      name: "Dessert Cake",
      price: 150,
      priceText: "रु 150",
      description: "Moist layered dessert cake with rich cream filling, perfect to end your meal.",
      category: "dessert",
      spice: 0,
      image: "/menu_items/desert_cake.png",
      popular: false
    }
  ];

  const categories = [
    { id: 'all', name: 'All Items', icon: <FiBookOpen /> },
    { id: 'nepali', name: 'Nepali Specials', icon: <FiSun /> },
    { id: 'dessert', name: 'Desserts', icon: <FiSun /> }
  ];

  const renderSpiceLevel = (level) => {
    const peppers = [];
    for (let i = 0; i < level; i++) {
      peppers.push(<FiDroplet key={i} />);
    }
    return peppers;
  };

  const handleOrderClick = (item) => {
    setSelectedItem(item);
    setOrderQuantity(1);
    setCustomerName('');
    setCustomerPhone('');
    setDeliveryMethod('pickup');
    setOrderError('');
    setShowModal(true);
  };

  const handlePlaceOrder = () => {
    const trimmedName = customerName.trim();
    const phonePattern = /^\d{10}$/;

    if (!trimmedName) {
      setOrderError('Name is required.');
      return;
    }

    if (!phonePattern.test(customerPhone.trim())) {
      setOrderError('Phone number must be exactly 10 digits.');
      return;
    }

    setOrderError('');

    // Here you would normally send to backend
    console.log('Order placed:', {
      item: selectedItem.name,
      quantity: orderQuantity,
      itemTotal,
      deliveryCharge,
      total: finalTotal,
      customerName: trimmedName,
      customerPhone: customerPhone.trim(),
      deliveryMethod,
      timestamp: new Date().toISOString()
    });
    
    setShowModal(false);
    setOrderSuccessMessage("Thanks for your order! We will call you shortly to confirm the details.");
    setOrderSuccess(true);
    setTimeout(() => setOrderSuccess(false), 3000);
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
            {cat.icon} {cat.name}
          </button>
        ))}
      </div>

      {/* Success Toast */}
      {orderSuccess && (
        <div className="order-toast">
          🎉 {orderSuccessMessage}
        </div>
      )}

      <div className="menu-grid">
        {filteredItems.map((item) => (
          <div key={item.id} className="menu-item-card">
            <div className="menu-item-image-wrap">
              <img className="menu-item-image" src={item.image} alt={item.name} loading="lazy" />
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
                <span className="menu-item-price">{item.priceText}</span>
                <button className="order-btn" onClick={() => handleOrderClick(item)}>
                  <FiShoppingCart /> Order Now
                </button>
              </div>
              {item.spice >= 3 && <span className="hot-badge"><FiStar /> Extra Spicy!</span>}
            </div>
          </div>
        ))}
      </div>

      {/* Order Modal */}
      {showModal && selectedItem && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowModal(false)}>
              <FiX />
            </button>
            
            <h3 className="modal-title">{selectedItem.name}</h3>
            <p className="modal-description">{selectedItem.description}</p>
            
            <div className="modal-price">
              {selectedItem.priceText} per plate
            </div>
            
            <div className="modal-quantity">
              <label>Quantity:</label>
              <div className="quantity-controls">
                <button 
                  className="qty-btn"
                  onClick={() => setOrderQuantity(Math.max(1, orderQuantity - 1))}
                >
                  -
                </button>
                <span className="qty-number">{orderQuantity}</span>
                <button 
                  className="qty-btn"
                  onClick={() => setOrderQuantity(orderQuantity + 1)}
                >
                  +
                </button>
              </div>
            </div>
            
            <div className="modal-total">
              <span>Items Total:</span>
              <span className="total-amount">रु {itemTotal}</span>
            </div>

            {deliveryMethod === 'home-delivery' && (
              <div className="modal-total">
                <span>Home Delivery Charge:</span>
                <span className="total-amount">रु 50</span>
              </div>
            )}

            <div className="modal-total">
              <span>Grand Total:</span>
              <span className="total-amount">रु {finalTotal}</span>
            </div>

            <div className="modal-form">
              <div className="modal-form-group">
                <label htmlFor="order-name">Name</label>
                <input
                  id="order-name"
                  type="text"
                  placeholder="Enter your full name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                />
              </div>

              <div className="modal-form-group">
                <label htmlFor="order-phone">Phone Number</label>
                <input
                  id="order-phone"
                  type="tel"
                  placeholder="98XXXXXXXX"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                />
              </div>

              <div className="modal-form-group">
                <label htmlFor="delivery-method">Delivery Method</label>
                <select
                  id="delivery-method"
                  value={deliveryMethod}
                  onChange={(e) => setDeliveryMethod(e.target.value)}
                >
                  <option value="pickup">Pickup</option>
                  <option value="home-delivery">Home Delivery</option>
                </select>
              </div>
            </div>

            {orderError && <p className="modal-error">{orderError}</p>}
            
            <div className="modal-actions">
              <button className="modal-cancel" onClick={() => setShowModal(false)}>
                Cancel
              </button>
              <button className="modal-order" onClick={handlePlaceOrder}>
                Confirm Order
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="offer-banner">
        <p><FiHeart /> Homedelivery Within Our Area is availiable.<FiHeart /></p>
      </div>
    </section>
  );
}

export default Menu;