import express, { NextFunction, Request, Response } from "express";
import postsRouter from "./modules/posts/routes/posts.routes";
import { buildTodoRouter } from "./modules/todos/todo.container";
// import { customLogger } from "./middleware/custom-logger";
import pinoHttp from "pino-http";
import { logger } from "./lib/logger";
import { privateGuard } from "./middleware/private-guard";
import { checkApiKey } from "./middleware/check-api-key";
import { buildUserRouter } from "./modules/users/user.container";
import { errorHandler } from "./middleware/error.middleware";

const app = express();

app.use(express.json());
// app.use(customLogger);
app.use(pinoHttp({ logger })); // middleware to log information and errors

app.get("/", (_req, res) => {
  res.json({ message: "Hello!" });
});

app.get("/health", (_req, res) => {
  res.status(200).json({ ok: true });
});

app.get("/random-joke", (_req, res) => {
  //
  //   res.status(200).send("joke");
  res.status(200).json({ message: "Random joke ..." });
});

app.get("/old-path", (_req, res) => {
  res.redirect(302, "/new-path");
});

app.get("/new-path", (_req, res) => {
  res.status(200).json({ message: "Welcome!" });
});

// Authorization - "x78yz" - доступ только по секрету
app.get("/private", privateGuard, (_req, res) => {
  res
    .status(200)
    .json({ message: "This is private information. Only with key!" });
});

app.get("/secure", checkApiKey, (req, res) => {
  // if(req.headers["x-api-key"] !== "12345"){
  //   res.status(401).json({error: "Unauthorized"});
  // } // <-- эту часть кода засунули в middleware - checkApiKey
  res.status(200).json({ message: "Access granted", price: 20 });
  // res.status(200).send(JSON.stringify({message: "Access granted"}));
  // res.status(200).send("Access granted");
});

app.use("/todos", buildTodoRouter());
app.use("/users", buildUserRouter());

app.use("/posts", postsRouter);

// error hanler should stand at very end
app.use(errorHandler);

export default app;

// const headers = {
//   Accept: "application/json",
//   "x-api-keyof": "123456",
// };

// const {Accept}= headers;
// console.log(headers.Accept);
// console.log(headers["x-api-keyof"]);

// SCRIPTS IN POSTMAN FOR TESTING OUR REQUESTS

// if(pm.response.code === 200){
//     pm.test("Status code is 200", function () {
// } // ЭТОТ КОД МЫ НЕ ПИСАЛИ

// pm.test("Status code is 200", function(){
//     pm.expect(pm.response.code).to.eql(200);
// })

// pm.test("Response body contains message", function(){
//     const responseBody = pm.response.json();
//     pm.expect(responseBody.message).to.eql("Access granted");
// })

// ORM Object-Ralational Mapping -
// js. ts ---> SQL
