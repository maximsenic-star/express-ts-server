import { NextFunction, Request, Response } from "express";
import { InvalidCredentialsError, UserAlreadyExistsError } from "../lib/errors";
import z, { ZodError } from "zod";
import { logger } from "../lib/logger";

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) {
  // Domain Errors
  if (err instanceof UserAlreadyExistsError) {
    return res.status(409).json({ error: err.message });
  }
  if (err instanceof InvalidCredentialsError) {
    return res.status(400).json({ error: err.message });
  }
  // Zod errors
  if (err instanceof ZodError) {
    return res
      .status(400)
      .json({ error: "Validation error", details: z.treeifyError(err) });
  }
  // DB errors

  // fallback
  return res.status(500).json({ error: "Internal Server Error" });
}
