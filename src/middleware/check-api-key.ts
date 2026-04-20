import { NextFunction, Request, Response } from "express";

export const checkApiKey = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (req.headers["x-api-key"] !== "12345") {
    res.status(401).json({ error: "Unauthorized" });
  }
  next();
};


// req -> middleware -> middleware -> middleware -> route -> res