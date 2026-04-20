import { TodoService } from "./todo.service";
import { Request, Response } from "express";

// Adapter layer - http requests ---> use case
// We work with req, res, Express, status code for errors

export class TodoController {
  constructor(private readonly service: TodoService) {
    this.service = service;
  }
  getAll = async (_req: Request, res: Response) => {
    const todos = await this.service.getAll();
    res.status(200).json(todos);
  };

  create = async (req: Request, res: Response) => {
    const { title } = req.body;

    if (!title) {
      res.status(400).json({ error: "Bad request" });
    }
    try {
      const todo = await this.service.create(title);
      res.status(200).json(todo);
    } catch (err) {
      if (err instanceof Error) {
        res.send(400).json({ error: err.message });
      }
    }
  };
}
