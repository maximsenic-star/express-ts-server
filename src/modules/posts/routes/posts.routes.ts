import { Post } from "../posts.types";
import { Router } from "express";
import { v7 as uuid } from "uuid";

const router = Router();

const posts: Post[] = [
  { id: uuid(), title: "Cloudy weather", text: "It is dark again" },
];

/*
 * GET /posts
 */

router.get("/", (_req, res) => {
  res.status(200).json(posts);
});

/**
 * GET /posts/:id
 */

router.get("/:id", (req, res) => {
  // path params
  const { id } = req.params;
  const post = posts.find((post) => post.id === id);

  if (!post) {
    res.status(404).json({ error: `Post with id ${id} not found` });
  }

  res.status(200).json(post);
});

/**
 * POST /posts
 */
router.post("/", (req, res) => {
  const { title, text } = req.body;

  if (!title || !text) {
    res.status(400).json({ error: "Bad request" });
  }
  const post = { id: uuid(), title, text };
  posts.push(post);
  res.status(201).json(post);
});

/**
 * PATCH /posts/:id
 */
router.patch("/:id", (req, res) => {
  const { id } = req.params;
  // Check existance of post with this id
  const post = posts.find((post) => post.id === id);

  if (!post) {
    res.status(404).json({ error: `Post with id ${id} not found` });
    throw new Error("Not found"); // до сюда не дойдет
  }

  const { title, text } = req.body;

  if (!title && !text) {
    res.status(400).json({ error: `Bad request. No title or text` });
  }

  if (text) {
    post.text = text;
  }

  if (title) {
    post.title = title;
  }

  res.status(200).json(post);
});

/**
 * DELETE /posts/:id
 */

router.delete("/:id", (req, res) => {
  const { id } = req.params;
  // Check existance of post with this id
  const post = posts.find((post) => post.id === id);
  if (!post) {
    res.status(404).json({ error: `Post with id ${id} not found` });
    throw new Error("Not found"); // до сюда не дойдет
  }
  // Find index of post
  const indexOfPost = posts.findIndex((p) => post.id === id);
  // Remove from array by index
  posts.splice(indexOfPost, 1);

  res.status(204).json(post);
});

export default router;

// path variable
// /user/15/orders

// /orders/15 -> {price: 2000, user_id: 10}

// query params
// /orders?order_id=15 ----- ПЛОХО - лучше использовать path variable
// /orders?user_id=15 -> [{user_id:15, price: 10}]
// /products?price_max=15&price_min=2&color=red

// Query params
// /dogs?min_age=7. [{name: "Lola", age: 8}]
// /dogs?min_age=1. [{name: "Lola", age: 8},{name: "Leya", age: 5}]
// /dogs?name=Lola. [{name: "Lola", age: 8}]

// Path variable
// /dogs/Lola {name: "Lola", age: 8}
// /dogs/123 {id: 123, name: "Bobby"}

// layer - слои
// responsibility - у каждого уровня своя зона ответственности


// persistance layer - repository - только хранение информации - чтение, запись в базе данных
// domain - entity - а с чем мы работаем? С какой сущностью - типы и схемы