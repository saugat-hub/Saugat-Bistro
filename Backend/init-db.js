import { sequelize } from './config/db.js';
import { Table } from './models/tableModel.js';
import Product from './models/productModel.js';
import { Contact } from './models/contactModel.js';

const initializeDatabase = async () => {
  try {
    // Sync all models
    await sequelize.sync({ force: true });
    console.log('Database synced successfully');

    // Create sample tables
    const tables = [
      { number: 1, capacity: 2, status: 'available' },
      { number: 2, capacity: 4, status: 'available' },
      { number: 3, capacity: 6, status: 'available' },
      { number: 4, capacity: 8, status: 'available' },
      { number: 5, capacity: 2, status: 'available' },
      { number: 6, capacity: 4, status: 'available' }
    ];

    await Table.bulkCreate(tables);
    console.log('Sample tables created');

    // Create comprehensive Nepali menu products
    const products = [
      // Appetizers & Snacks
      {
        name: "Veg Momo (8 pcs)",
        description: "Steamed dumplings filled with fresh vegetables and spices",
        price: 120,
        category: "appetizers",
        image: "/uploads/veg-momo.jpg"
      },
      {
        name: "Chicken Momo (8 pcs)",
        description: "Steamed dumplings filled with minced chicken and spices",
        price: 160,
        category: "appetizers",
        image: "/uploads/chicken-momo.jpg"
      },
      {
        name: "Buff Momo (8 pcs)",
        description: "Steamed dumplings filled with minced buffalo meat and spices",
        price: 140,
        category: "appetizers",
        image: "/uploads/buff-momo.jpg"
      },
      {
        name: "Chatamari (Newari Pizza)",
        description: "Traditional Newari rice flour crepe with toppings",
        price: 180,
        category: "appetizers",
        image: "/uploads/chatamari.jpg"
      },
      {
        name: "Aloo Chop (Potato Fritters)",
        description: "Crispy potato fritters served with chutney",
        price: 60,
        category: "appetizers",
        image: "/uploads/aloo-chop.jpg"
      },
      {
        name: "Sekuwa (Chicken/Buff)",
        description: "Grilled marinated meat skewers with spices",
        price: 200,
        category: "appetizers",
        image: "/uploads/sekuwa.jpg"
      },

      // Main Course
      {
        name: "Dal Bhat Tarkari (Veg)",
        description: "Traditional Nepali meal with rice, lentil soup, and vegetable curry",
        price: 180,
        category: "main_course",
        image: "/uploads/dal-bhat-veg.jpg"
      },
      {
        name: "Dal Bhat with Chicken Curry",
        description: "Traditional Nepali meal with rice, lentil soup, and chicken curry",
        price: 250,
        category: "main_course",
        image: "/uploads/dal-bhat-chicken.jpg"
      },
      {
        name: "Dal Bhat with Buff Curry",
        description: "Traditional Nepali meal with rice, lentil soup, and buffalo curry",
        price: 230,
        category: "main_course",
        image: "/uploads/dal-bhat-buff.jpg"
      },
      {
        name: "Thakali Khana Set (Chicken)",
        description: "Complete Thakali meal with chicken curry and traditional sides",
        price: 350,
        category: "main_course",
        image: "/uploads/thakali-chicken.jpg"
      },
      {
        name: "Thakali Khana Set (Mutton)",
        description: "Complete Thakali meal with mutton curry and traditional sides",
        price: 450,
        category: "main_course",
        image: "/uploads/thakali-mutton.jpg"
      },
      {
        name: "Gundruk Dhido Set",
        description: "Traditional fermented greens with millet porridge",
        price: 300,
        category: "main_course",
        image: "/uploads/gundruk-dhido.jpg"
      },

      // Noodles & Soups
      {
        name: "Wai Wai Sadeko",
        description: "Spicy instant noodles with vegetables and spices",
        price: 80,
        category: "noodles_soups",
        image: "/uploads/wai-wai.jpg"
      },
      {
        name: "Chicken Thukpa",
        description: "Nepali noodle soup with chicken and vegetables",
        price: 180,
        category: "noodles_soups",
        image: "/uploads/chicken-thukpa.jpg"
      },
      {
        name: "Veg Thukpa",
        description: "Nepali noodle soup with vegetables and herbs",
        price: 150,
        category: "noodles_soups",
        image: "/uploads/veg-thukpa.jpg"
      },
      {
        name: "Buff Chowmein",
        description: "Stir-fried noodles with buffalo meat and vegetables",
        price: 160,
        category: "noodles_soups",
        image: "/uploads/buff-chowmein.jpg"
      },
      {
        name: "Egg Chowmein",
        description: "Stir-fried noodles with egg and vegetables",
        price: 150,
        category: "noodles_soups",
        image: "/uploads/egg-chowmein.jpg"
      },
      {
        name: "Chicken Chowmein",
        description: "Stir-fried noodles with chicken and vegetables",
        price: 180,
        category: "noodles_soups",
        image: "/uploads/chicken-chowmein.jpg"
      },

      // Newari Cuisine
      {
        name: "Samay Baji Set",
        description: "Traditional Newari feast with beaten rice and various accompaniments",
        price: 400,
        category: "newari",
        image: "/uploads/samay-baji.jpg"
      },
      {
        name: "Bara (Lentil Patties)",
        description: "Crispy lentil patties served with chutney",
        price: 100,
        category: "newari",
        image: "/uploads/bara.jpg"
      },
      {
        name: "Yomari (2 pcs)",
        description: "Sweet rice flour dumplings filled with jaggery and sesame",
        price: 120,
        category: "newari",
        image: "/uploads/yomari.jpg"
      },
      {
        name: "Chhoila (Buff)",
        description: "Spicy grilled buffalo meat with traditional spices",
        price: 200,
        category: "newari",
        image: "/uploads/chhoila.jpg"
      },
      {
        name: "Sapu Mhicha",
        description: "Traditional Newari dish with buffalo tripe and spices",
        price: 250,
        category: "newari",
        image: "/uploads/sapu-mhicha.jpg"
      },

      // Beverages
      {
        name: "Lassi (Sweet/Salted)",
        description: "Traditional yogurt-based drink with cardamom and saffron",
        price: 80,
        category: "beverages",
        image: "/uploads/lassi.jpg"
      },
      {
        name: "Milk Tea",
        description: "Traditional Nepali milk tea with spices",
        price: 30,
        category: "beverages",
        image: "/uploads/milk-tea.jpg"
      },
      {
        name: "Black Tea",
        description: "Strong black tea served hot",
        price: 20,
        category: "beverages",
        image: "/uploads/black-tea.jpg"
      },
      {
        name: "Coffee (Milk)",
        description: "Nepali style coffee with milk",
        price: 60,
        category: "beverages",
        image: "/uploads/coffee.jpg"
      },
      {
        name: "Soft Drinks (Bottle)",
        description: "Various soft drinks and sodas",
        price: 50,
        category: "beverages",
        image: "/uploads/soft-drinks.jpg"
      },
      {
        name: "Mineral Water (1L)",
        description: "Pure mineral water",
        price: 25,
        category: "beverages",
        image: "/uploads/mineral-water.jpg"
      },

      // Desserts
      {
        name: "Gulab Jamun",
        description: "Sweet milk dumplings soaked in sugar syrup",
        price: 120,
        category: "desserts",
        image: "/uploads/gulab-jamun.jpg"
      },
      {
        name: "Rasmalai",
        description: "Soft cottage cheese patties in sweet milk",
        price: 150,
        category: "desserts",
        image: "/uploads/rasmalai.jpg"
      },
      {
        name: "Jalebi",
        description: "Crispy sweet spirals soaked in sugar syrup",
        price: 80,
        category: "desserts",
        image: "/uploads/jalebi.jpg"
      },

      // Breads & Rotis
      {
        name: "Roti",
        description: "Fresh whole wheat flatbread served hot",
        price: 30,
        category: "breads",
        image: "/uploads/roti.jpg"
      },
      {
        name: "Naan",
        description: "Soft leavened bread baked in tandoor",
        price: 40,
        category: "breads",
        image: "/uploads/naan.jpg"
      },
      {
        name: "Puri",
        description: "Deep-fried puffed bread",
        price: 35,
        category: "breads",
        image: "/uploads/puri.jpg"
      },

      // Street Food
      {
        name: "Pani Puri",
        description: "Crispy puris filled with spiced water and chutney",
        price: 70,
        category: "street_food",
        image: "/uploads/pani-puri.jpg"
      },
      {
        name: "Samosa",
        description: "Crispy pastry filled with spiced potatoes and peas",
        price: 50,
        category: "street_food",
        image: "/uploads/samosa.jpg"
      },
      {
        name: "Pakora",
        description: "Crispy fritters made with vegetables and gram flour",
        price: 60,
        category: "street_food",
        image: "/uploads/pakora.jpg"
      }
    ];

    await Product.bulkCreate(products);
    console.log('Sample products created');

    console.log('Database initialization completed successfully!');
  } catch (error) {
    console.error('Error initializing database:', error);
  } finally {
    await sequelize.close();
  }
};

initializeDatabase(); 