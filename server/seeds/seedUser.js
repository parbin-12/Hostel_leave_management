import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import bcrypt from 'bcryptjs';

dotenv.config();

// MongoDB connection
const mongo_uri = process.env.MONGO_URI || "mongodb+srv://yadavprabin092:cse123@cluster0.fobkrd5.mongodb.net/hostel_db?retryWrites=true&w=majority";

mongoose.connect(mongo_uri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log("MongoDB connection error:", err));

// Seed users
const seedUser = async () => {
  try {
    // Clear existing users
    await User.deleteMany();

    // Hash passwords
    const hashedPassword = await bcrypt.hash('password123', 10);

    const users = [
      {
        name: "Admin User",
        email: "admin@hostel.com",
        password: hashedPassword,
        role: "admin"
      },
      {
        name: "John Doe",
        email: "john@example.com",
        password: hashedPassword,
        role: "user"
      },
      {
        name: "Jane Smith",
        email: "jane@example.com",
        password: hashedPassword,
        role: "user"
      }
    ];

    const createdUsers = await User.insertMany(users);
    console.log("Users seeded:", createdUsers);
    process.exit();
  } catch (err) {
    console.error("Error seeding users:", err);
    process.exit(1);
  }
};

seedUser();
