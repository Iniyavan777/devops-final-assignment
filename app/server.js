const express = require('express');
const app = express();
app.use(express.json());

let tasks = [
  { id: 1, title: "Deploy on EC2", done: false },
  { id: 2, title: "Set up CI/CD", done: false }
];

// Health check - used by monitoring & load balancer checks
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', uptime: process.uptime() });
});

app.get('/tasks', (req, res) => res.json(tasks));

app.post('/tasks', (req, res) => {
  const task = { id: tasks.length + 1, title: req.body.title, done: false };
  tasks.push(task);
  res.status(201).json(task);
});

app.put('/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id === parseInt(req.params.id));
  if (!task) return res.status(404).json({ error: 'Not found' });
  task.done = req.body.done ?? task.done;
  res.json(task);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Task API running on port ${PORT}`));
