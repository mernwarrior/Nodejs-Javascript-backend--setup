import { Request, Response } from "express";
import { UserRepository } from "../repositories/user.repository";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { successResponse, errorResponse } from "../utils/responseMsg";

const userRepo = new UserRepository();

export const adminLogin = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const user = await userRepo.findByEmail(email);

    if (!user) return res.status(404).json(errorResponse("User not found"));
    if (user.role !== "ADMIN")
      return res.status(403).json(errorResponse("Access denied"));

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json(errorResponse("Invalid credentials"));

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET!,
      { expiresIn: "1d" }
    );
    res.status(200).json(successResponse("Login successful", { token }));
  } catch (err) {
    res.status(500).json(errorResponse("Server error", err));
  }
};
