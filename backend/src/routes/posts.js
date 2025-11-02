const express = require('express');
const router = express.Router();

// Lightweight in-memory "DB" for starter demo
let posts = [
  { id: 1, title: "Hello World", slug: "hello-world", content: "Первый пост", author: {name: "Admin"}, createdAt: new Date().toISOString() }
];

router.get('/', (req, res) => {
  res.json(posts);
});

router.get('/:slug', (req, res) => {
  const p = posts.find(x => x.slug === req.params.slug);
  if (!p) return res.status(404).json({error: 'Not found'});
  res.json(p);
});

router.post('/', (req, res) => {
  const { title, content, slug } = req.body;
  const id = posts.length + 1;
  const post = { id, title, slug, content, author: {name: 'Author'}, createdAt: new Date().toISOString() };
  posts.unshift(post);
  res.status(201).json(post);
});

module.exports = router;
