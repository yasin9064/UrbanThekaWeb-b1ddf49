// Description: Get menu items by category
// Endpoint: GET /api/menu
// Request: { category?: string }
// Response: { items: Array<{ _id: string, name: string, description: string, price: number, category: string, icon?: string }> }
export const getMenuItems = (category?: string) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const allItems = [
        // Beverages
        { _id: '1', name: 'Chai', description: 'Traditional Indian tea with milk and spices', price: 10, category: 'Beverages', icon: '☕' },
        { _id: '2', name: 'Coffee', description: 'Hot brewed coffee with milk', price: 20, category: 'Beverages', icon: '☕' },
        { _id: '3', name: 'Cold Coffee', description: 'Chilled coffee with ice cream', price: 40, category: 'Beverages', icon: '🧊' },
        { _id: '4', name: 'Lassi', description: 'Yogurt-based refreshing drink', price: 30, category: 'Beverages', icon: '🥛' },
        { _id: '5', name: 'Fresh Juice', description: 'Orange, Mango, or Pomegranate', price: 50, category: 'Beverages', icon: '🧃' },
        
        // Snacks & Starters
        { _id: '6', name: 'Samosa', description: 'Crispy pastry with spiced potato filling', price: 15, category: 'Snacks & Starters', icon: '🥟' },
        { _id: '7', name: 'Pakora', description: 'Battered and fried vegetable fritters', price: 25, category: 'Snacks & Starters', icon: '🍟' },
        { _id: '8', name: 'Chaat', description: 'Spicy street food with tamarind chutney', price: 35, category: 'Snacks & Starters', icon: '🍲' },
        { _id: '9', name: 'Momos', description: 'Steamed dumplings with vegetable filling', price: 40, category: 'Snacks & Starters', icon: '🥟' },
        { _id: '10', name: 'Spring Rolls', description: 'Crispy rolls with vegetable filling', price: 30, category: 'Snacks & Starters', icon: '🌯' },
        
        // Main Course
        { _id: '11', name: 'Biryani', description: 'Fragrant rice with vegetables and spices', price: 80, category: 'Main Course', icon: '🍚' },
        { _id: '12', name: 'Thali', description: 'Complete meal with rice, dal, and vegetables', price: 70, category: 'Main Course', icon: '🍛' },
        { _id: '13', name: 'Noodles', description: 'Stir-fried noodles with vegetables', price: 60, category: 'Main Course', icon: '🍜' },
        { _id: '14', name: 'Fried Rice', description: 'Basmati rice with mixed vegetables', price: 65, category: 'Main Course', icon: '🍚' },
        { _id: '15', name: 'Paneer Curry', description: 'Cottage cheese in creamy tomato sauce', price: 90, category: 'Main Course', icon: '🍲' },
        
        // Desserts
        { _id: '16', name: 'Gulab Jamun', description: 'Sweet milk solids in sugar syrup', price: 25, category: 'Desserts', icon: '🍮' },
        { _id: '17', name: 'Kheer', description: 'Rice pudding with milk and nuts', price: 30, category: 'Desserts', icon: '🍚' },
        { _id: '18', name: 'Ice Cream', description: 'Vanilla, Chocolate, or Mango flavors', price: 35, category: 'Desserts', icon: '🍦' },
        { _id: '19', name: 'Jalebi', description: 'Crispy sweet spirals in sugar syrup', price: 20, category: 'Desserts', icon: '🍯' },
        { _id: '20', name: 'Falooda', description: 'Layered dessert with ice cream and vermicelli', price: 50, category: 'Desserts', icon: '🍨' },
        
        // Specials
        { _id: '21', name: 'Urban Special Thali', description: 'Chef\'s special combination meal', price: 120, category: 'Specials', icon: '👨‍🍳' },
        { _id: '22', name: 'Combo Meal', description: 'Main course + Beverage + Dessert', price: 150, category: 'Specials', icon: '🎁' },
        { _id: '23', name: 'Student Special', description: 'Affordable meal for students', price: 50, category: 'Specials', icon: '🎓' },
        { _id: '24', name: 'Family Pack', description: 'Meal for 4 people', price: 400, category: 'Specials', icon: '👨‍👩‍👧‍👦' },
      ];

      if (category) {
        const filtered = allItems.filter(item => item.category === category);
        resolve({ items: filtered });
      } else {
        resolve({ items: allItems });
      }
    }, 300);
  });
};

// Description: Get all menu categories
// Endpoint: GET /api/menu/categories
// Request: {}
// Response: { categories: string[] }
export const getMenuCategories = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        categories: ['Beverages', 'Snacks & Starters', 'Main Course', 'Desserts', 'Specials']
      });
    }, 200);
  });
};