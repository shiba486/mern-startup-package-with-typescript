import express from "express";
import { createUserValidator } from "@/validation/user.validation";
import { validateRequest } from "@/middlewares/validateRequest.middleware";
import { registerUser } from "@/controllers/auth/register";

const authRouter = express.Router();

authRouter.post(
  "/register",
  createUserValidator,
  validateRequest,
  registerUser
);

export {authRouter};
