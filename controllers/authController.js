const userModel = require("../models/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// REGISTER
const registerController = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      role,
      organisationName,
      hospitalName,
      phone,
      weight,
      age,
      address,
      bloodGroup,
      quantity,
    } = req.body;

    console.log("REQ BODY:", req.body); // debug

    //  check required fields
    if (!email || !password || !role || !address || !phone) {
      return res.status(400).send({
        success: false,
        message: "Missing required fields",
      });
    }

    // clean role safely
    const cleanRole = role ? role.toLowerCase().trim() : "";

    // allow all roles
    if (!["admin", "donor", "hospital", "organisation"].includes(cleanRole)) {
      return res.status(400).send({
        success: false,
        message: "Invalid role",
      });
    }

    // role-based validations
    if ((cleanRole === "donor" || cleanRole === "admin") && !name) {
      return res.status(400).send({
        success: false,
        message: "Name is required",
      });
    }

    if (cleanRole === "organisation" && !organisationName) {
      return res.status(400).send({
        success: false,
        message: "Organisation name required",
      });
    }

    if (cleanRole === "hospital" && !hospitalName) {
      return res.status(400).send({
        success: false,
        message: "Hospital name required",
      });
    }

    // ✅ check existing user
    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return res.status(400).send({
        success: false,
        message: "User already exists",
      });
    }

    //  hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    //  create user (IMPORTANT FIXES HERE)
    const user = new userModel({
      name: cleanRole === "donor" || cleanRole === "admin" ? name : undefined,
      email,
      password: hashedPassword,
      role: cleanRole,
      phone,
      address,
      bloodGroup,
      weight,
      age,
      quantity,
      organisationName:
        cleanRole === "organisation" ? organisationName : undefined,
      hospitalName: cleanRole === "hospital" ? hospitalName : undefined,
    });

    await user.save();

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    return res.status(201).send({
      success: true,
      message: "User Registered Successfully",
      user,
      token,
    });
  } catch (error) {
    console.log("REGISTER ERROR:", error);
    res.status(500).send({
      success: false,
      message: error.message,
    });
  }
};

// LOGIN
const loginController = async (req, res) => {
  try {
    console.log("LOGIN SECRET:", process.env.JWT_SECRET);
    const { email, password, role } = req.body;

    if (!email || !password) {
      return res.status(400).send({
        success: false,
        message: "Please provide email and password",
      });
    }

    const user = await userModel.findOne({ email });

    if (!user) {
      return res.status(404).send({
        success: false,
        message: "User not found",
      });
    }
    // ROLE CHECK
    if (user.role !== role) {
      return res.status(401).send({
        success: false,
        message: `You are not registered as ${role}`,
      });
    }

    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      return res.status(401).send({
        success: false,
        message: "Invalid password",
      });
    }

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    res.status(200).send({
      success: true,
      message: "Login Successful",
      token,
      user,
    });
  } catch (error) {
    console.log("LOGIN ERROR:", error);
    res.status(500).send({
      success: false,
      message: "Error in login API",
    });
  }
};

// CURRENT USER
const currentUserController = async (req, res) => {
  try {
    console.log("USER:", req.user);
    const user = await userModel.findById(req.user.userId);
    // const user = await userModel.findById(req.user.id).select("-password");

    // if (!user) {
    //   return res.status(404).send({
    //     success: false,
    //     message: "User not found",
    //   });
    // }
    return res.status(200).send({
      success: true,
      message: "User fetched Successfully",
      user,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Auth error",
      error,
    });
  }
};

module.exports = {
  registerController,
  loginController,
  currentUserController,
};
