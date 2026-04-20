import { Router } from "express";
import { UserController } from "./user.controller";

export function createUserRouter(controller: UserController): Router {
  const router = Router();
  router.post("/login", controller.login);
  router.post("/register", controller.register);

  return router;
}
