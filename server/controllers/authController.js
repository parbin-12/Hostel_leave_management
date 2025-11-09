import User from "../models/User.js";
import jwt from "jsonwebtoken";

const COLLEGE_DOMAIN = "@nitj.ac.in"; 


export const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    if (!email.endsWith(COLLEGE_DOMAIN)) {
      return res.status(400).json({ message: "Use your college email ID only." });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists." });
    }

    const newUser = await User.create({
      name,
      email,
      password, 
      role: role || "user",
    });

   
    const token = jwt.sign(
      { id: newUser._id, role: newUser.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(201).json({
      message: "Registration successful!",
      token,
      role: newUser.role,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

   
    if (!email.endsWith(COLLEGE_DOMAIN)) {
      return res.status(400).json({ message: "Use your college email ID only." });
    }

   
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    const isMatch = await user.matchPassword(password);
    if (!isMatch) return res.status(401).json({ message: "Invalid password" });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      message: "Login successful",
      token,
      role: user.role,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
