// Run with: npm run seed
// Populates the database with a default admin user and some sample products.
require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const User = require('./models/User');
const Product = require('./models/Product');

const sampleProducts = [
  {
    name: 'Wireless Headphones',
    description: 'Over-ear Bluetooth headphones with noise cancellation and 30hr battery life.',
    price: 2499,
    category: 'Electronics',
    stock: 25,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=200&fit=crop',
  },
  {
    name: 'Smart Watch',
    description: 'Fitness tracker with heart-rate monitor, GPS, and 7-day battery.',
    price: 3999,
    category: 'Electronics',
    stock: 15,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=200&fit=crop',
  },
  {
    name: 'Cotton T-Shirt',
    description: 'Comfortable 100% cotton crew-neck t-shirt, available in multiple colors.',
    price: 499,
    category: 'Clothing',
    stock: 100,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=200&fit=crop',
  },
  {
    name: 'Stainless Steel Water Bottle',
    description: 'Insulated 1L bottle that keeps drinks cold for 24 hours or hot for 12 hours.',
    price: 799,
    category: 'Home & Kitchen',
    stock: 40,
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=300&h=200&fit=crop',
  },
  {
    name: 'Yoga Mat',
    description: 'Non-slip, eco-friendly 6mm thick yoga mat with carry strap.',
    price: 1199,
    category: 'Sports',
    stock: 30,
    image: 'https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=300&h=200&fit=crop',
  },
  {
    name: 'Novel: The Silent Ocean',
    description: 'A gripping fictional thriller set on the high seas. Paperback edition.',
    price: 349,
    category: 'Books',
    stock: 60,
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=200&fit=crop',
  },
];

const seedData = async () => {
  try {
    await connectDB();

    await User.deleteMany({});
    await Product.deleteMany({});

    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'admin123',
      role: 'admin',
    });

    const demoUser = await User.create({
      name: 'Demo User',
      email: 'usesr@example.com',
      password: 'user123',
      role: 'user',
    });

    const productsWithCreator = sampleProducts.map((p) => ({ ...p, createdBy: admin._id }));
    await Product.insertMany(productsWithCreator);

    console.log('Seed data inserted successfully!');
    console.log('----------------------------------');
    console.log('Admin login -> email: admin@example.com | password: admin123');
    console.log('User  login -> email: user@example.com  | password: user123');
    console.log('----------------------------------');

    process.exit(0);
  } catch (err) {
    console.error('Error seeding data:', err.message);
    process.exit(1);
  }
};

seedData();