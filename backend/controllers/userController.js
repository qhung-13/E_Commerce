import User from "../models/userModel.js";
import asyncHandler from "../middlewares/asyncHandler.js";
import bcrypt from "bcryptjs";
import createToken from "../utils/createToken.js";
import jwt from "jsonwebtoken";

const createUser = asyncHandler(async (req, res) => {
  const { userName, userEmail, userPassword } = req.body;
  if (!userName || !userEmail || !userPassword) {
    throw new Error("Please fill all the inputs");
  }
  const userExists = await User.findOne({ userEmail });
  if (userExists) {
    res.status(400);
    throw new Error("User already exists");
  }

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(userPassword, salt);

  const newUser = new User({
    userName,
    userEmail,
    userPassword: hashedPassword,
  });

  try {
    await newUser.save();
    createToken(res, newUser._id);

    res.status(201).json({
      _id: newUser._id,
      userName: newUser.userName,
      userEmail: newUser.userEmail,
      isAdmin: newUser.isAdmin,
    });
  } catch (error) {
    console.log(error);
    res.status(400);
    throw Error("Invalid user data");
  }
});

const loginUser = asyncHandler(async (req, res) => {
  const { userEmail, userPassword } = req.body;

  const existingUser = await User.findOne({ userEmail });

  if (existingUser) {
    const isPasswordValid = await bcrypt.compare(
      userPassword,
      existingUser.userPassword,
    );

    if (isPasswordValid) {
      createToken(res, existingUser._id);

      res.status(200).json({
        _id: existingUser._id,
        userName: existingUser.userName,
        userEmail: existingUser.userEmail,
        isAdmin: existingUser.isAdmin,
      });
      return;
    }
  }

  res.status(401);
  throw new Error("Invalid email or password");
});

const logoutCurrentUser = asyncHandler(async (req, res) => {
  res.cookie("jwt", "", {
    httpOnly: true,
    expires: new Date(),
  });

  res.status(200).json({ message: "Logged out successfully" });
});

const getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.find({});
  res.json({ users });
});

const getCurrentUserProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  if (user) {
    res.json({
      _id: user._id,
      username: user.userName,
      email: user.userEmail,
    });
  } else {
    res.status(404);
    throw new Error("User not found");
  }
});

const updateCurrentUserProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  if (user) {
    user.userName = req.body.userName || user.userName;
    user.userEmail = req.body.userEmail || user.userEmail;

    if (req.body.password) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(req.body.userPassword, salt);
      user.userPassword = hashedPassword;
    }

    const updateUser = await user.save();
    res.json({
      _id: updateUser._id,
      username: updateUser.userName,
      email: updateUser.userEmail,
      isAdmin: updateUser.isAdmin,
    });
  } else {
    res.status(404);
    throw new Error("User not found");
  }
});

const deleteUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (user) {
    if (user.isAdmin) {
      res.status(400);
      throw new Error("Cannot delete admin user");
    }
    await User.deleteOne({ _id: user._id });
    res.json({ message: "User removed" });
  } else {
    res.status(404);
    throw new Error("User not found");
  }
});

const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).select("-userPassword");
  if (user) {
    res.json(user);
  } else {
    res.status(404);
    throw new Error("User not found");
  }
});

const updateUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (user) {
    user.userName = req.body.userName || user.userName;
    user.userEmail = req.body.userEmail || user.userEmail;

    if (req.body.isAdmin !== undefined) {
      user.isAdmin = req.body.isAdmin;
    }

    if (req.body.userPassword) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(req.body.userPassword, salt);
      user.userPassword = hashedPassword;
    }

    const updateUser = await user.save();
    res.json({
      _id: updateUser._id,
      userName: updateUser.userName,
      userEmail: updateUser.userEmail,
      isAdmin: updateUser.isAdmin,
    });
  } else {
    res.status(404);
    throw new Error("User not found");
  }
});

export {
  createUser,
  loginUser,
  logoutCurrentUser,
  getAllUsers,
  getCurrentUserProfile,
  updateCurrentUserProfile,
  deleteUserById,
  getUserById,
  updateUserById,
};
