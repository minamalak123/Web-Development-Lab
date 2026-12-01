// Express backend for the mini-twitter REST API.
// Data lives in in-memory arrays and is lost on restart.
const express = require("express");

const PORT = 3000;
const app = express();

// --- Middleware -------------------------------------------------------------

app.use(express.json());

// The Vite dev server (localhost:5173) is a different origin than this
// server (localhost:3000), so the browser needs CORS headers.
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "Content-Type");
  res.header("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
  if (req.method === "OPTIONS") {
    return res.sendStatus(204); // preflight
  }
  next();
});

// --- In-memory storage ------------------------------------------------------

let posts = []; // { id, name, content }
let comments = []; // { id, postId, comment }
let postCounter = 1;
let commentCounter = 1;

// --- Helpers ------------------------------------------------------------------

const getPostById = (id) => posts.find((p) => p.id === Number(id));

// Accept `title` as an alias for `name` (the lab slide's example uses it).
const readName = (body) => body.name ?? body.title;

const postNotFound = (res) => res.status(404).json({ error: "Post not found" });

// --- Post routes --------------------------------------------------------------

app.post("/posts", (req, res) => {
  const name = readName(req.body);
  const { content } = req.body;

  if (!name || !content) {
    return res.status(400).json({ error: "name and content are required" });
  }

  const post = { id: postCounter++, name, content };
  posts.push(post);
  res.status(201).json(post);
});

app.get("/posts", (req, res) => {
  res.json(posts);
});

app.get("/posts/:id", (req, res) => {
  const post = getPostById(req.params.id);
  if (!post) return postNotFound(res);
  res.json(post);
});

app.put("/posts/:id", (req, res) => {
  const post = getPostById(req.params.id);
  if (!post) return postNotFound(res);

  const name = readName(req.body);
  const { content } = req.body;

  if (name !== undefined) post.name = name;
  if (content !== undefined) post.content = content;
  res.json(post);
});

// Deleting a post also removes its comments.
app.delete("/posts/:id", (req, res) => {
  const post = getPostById(req.params.id);
  if (!post) return postNotFound(res);

  posts = posts.filter((p) => p.id !== post.id);
  comments = comments.filter((c) => c.postId !== post.id);
  res.status(204).end();
});

// --- Comment routes -----------------------------------------------------------

app.post("/posts/:id/comments", (req, res) => {
  const post = getPostById(req.params.id);
  if (!post) return postNotFound(res);

  const { comment } = req.body;
  if (!comment) {
    return res.status(400).json({ error: "comment is required" });
  }

  const created = { id: commentCounter++, postId: post.id, comment };
  comments.push(created);
  res.status(201).json(created);
});

app.get("/posts/:id/comments", (req, res) => {
  const post = getPostById(req.params.id);
  if (!post) return postNotFound(res);

  res.json(comments.filter((c) => c.postId === post.id));
});

// --- Start --------------------------------------------------------------------

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
