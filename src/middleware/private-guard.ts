import { NextFunction, Request, Response } from "express";
import { logger } from "../lib/logger";
// import { error } from "node:console";

export const privateGuard = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const token = req.headers.authorization;
  logger.info("Private Guard middleware - check");
  if (token !== "x78yz") {
    return res.status(401).json({ error: "Unathorized" });
  }
  next();
};

// req ---> loggerMiddleware -> privateGuard -> route -> ... -> res
// bearer token
