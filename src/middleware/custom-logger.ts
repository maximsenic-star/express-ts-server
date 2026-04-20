import { NextFunction, Request, Response } from "express";

export const customLogger = ( req: Request, _res: Response, next: NextFunction,) => {
  const method = req.method;
  const url = req.url;
  console.log(`${method} ${url}`); // GET http://localhost:3000/health
  next();
};
