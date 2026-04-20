// import { UserAlreadyExistsError } from "../../lib/errors";
// import { errorHandler } from "../../middleware/error.middleware";
import { loginDto, LoginDto, RegisterDto, registerDto } from "./user.request.dto";
import UserService from "./user.service";
import { NextFunction, Request, Response } from "express";

export class UserController {
  constructor(private readonly service: UserService) {}

  register = async (req: Request, res: Response, next: NextFunction) => {
    // const { email, password } = req.body;
    try {
      const data: RegisterDto = registerDto.parse(req.body);
      // const result = await this.service.register(email, password);
      const result = await this.service.register(data);
      res.status(201).json(result);
    } catch (err) {
      next(err);
    }
  };
  login = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data: LoginDto = loginDto.parse(req.body);
      const result = await this.service.login(data);
      res.status(200).json(result);
    } catch (err) {
      next(err);
    }
  };
}
