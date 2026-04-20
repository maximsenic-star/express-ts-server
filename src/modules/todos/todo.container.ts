//wiring - соединим все наши независимые интерфейсы здесь

import { Router } from "express";
import { DrizzleRepository, InMemoryRepository } from "./todo.repository";
import { TodoService } from "./todo.service";
import { TodoController } from "./todo.controller";
import { createTodoRouter } from "./todo.router";

export function buildTodoRouter(): Router {
  // сможем поменять на другие варианты
  // например не In Memory - а, например, PostgereSQL
  // const repo = new InMemoryRepository();
  const repo = new DrizzleRepository();
  const service = new TodoService(repo);
  const controller = new TodoController(service);
  return createTodoRouter(controller);
}


