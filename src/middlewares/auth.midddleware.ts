import { NextFunction, Request, Response } from "express";
import { unAuthorizedException, forbiddenException, ErrorCode } from "@/lib/exception"
import jwt, { JwtPayload } from "jsonwebtoken";
import { config } from "@/config";
import { User } from "@/models/user.model"

// Extend Express Request type to include userId and userRole
export interface AuthRequest extends Request {
  userId?: string;
  userRole?: string;
}

/**
 * Auth middleware: verifies JWT token and attaches userId & userRole to request
 */
export const authMiddleware = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return next(new unAuthorizedException("Unauthorized", ErrorCode.UNAUTHORIZED));
    }

    const token = authHeader.split(" ")[1];
    const payload = jwt.verify(token, config.ACCESS_TOKEN_SECRET as string) as JwtPayload;

    const userId = payload?.userId || payload?.id || payload?.sub;
    if (!userId) {
      return next(new unAuthorizedException("Unauthorized", ErrorCode.UNAUTHORIZED));
    }

    const user = await User.findById(userId).select("-password");
    if (!user) {
      return next(new unAuthorizedException("Unauthorized", ErrorCode.UNAUTHORIZED));
    }

    // Attach user info to request
    req.userId = user._id as string;
    req.userRole = user.role; // assuming user.role exists

    next();
  } catch (error) {
    return next(new unAuthorizedException("Unauthorized", ErrorCode.UNAUTHORIZED));
  }
};

/**
 * Admin middleware: ensures the authenticated user is an admin
 */
export const adminMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    if (req.userRole !== "admin") {
      return next(new forbiddenException("Access denied. Admins only.", ErrorCode.FORBIDDEN));
    }
    next();
  } catch (error) {
    return next(new forbiddenException("Access denied. Admins only.", ErrorCode.FORBIDDEN));
  }
};
