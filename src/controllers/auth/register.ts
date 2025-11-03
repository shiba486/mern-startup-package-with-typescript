// node module
import { Request, Response } from "express";
import bcrypt from "bcrypt";
import { Document } from "mongoose";

// custom module
import { User } from "@/models/user.model";
import { logger } from "@/lib/winston"; 
import { IUser } from "@/types/user.type";


export const registerUser = async (
  req: Request,
  res: Response
) => {
  try {
    const { firstName, lastName, username, email, password, role, avatar, address } =
      req.body;

    // 1. Check if user with same email or username exists
    const existingUser = await User.findOne({
      $or: [{ email }, { username }],
    });
    if (existingUser) {
      return res.status(400).json({
        message: "User with this email or username already exists",
      });
    }

    // 2. Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 3. Create user
    const user: IUser & Document = new User({
      firstName,
      lastName,
      username,
      email,
      password: hashedPassword,
      role: role || "user",
      avatar,
      address,
    });

    await user.save();

    // 4. Respond with created user (without password)
    const userResponse = {
      id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      username: user.username,
      email: user.email,
      role: user.role,
      avatar: user.avatar,
      address: user.address,

    };

    logger.info(`New user registered: ${email}`);

    res.status(201).json({ message: "User registered successfully", user: userResponse });
  } catch (error: any) {
    logger.error("Error registering user", { error });
    res.status(500).json({ message: "Internal server error" });
  }
};
