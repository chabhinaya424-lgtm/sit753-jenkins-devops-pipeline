const express = require('express');
const app = express();

app.use(express.json());

let tasks = [
  { id: 1, title: 'Complete Jenkins HD task', completed: false }
];

app.get('/', (req, res) => {
  res.send('Student Task Manager App is running successfully.');
});

app.get('/tasks', (req, res) => {
  res.json(tasks);
});

app.post('/tasks', (req, res) => {
  const newTask = {
    id: tasks.length + 1,
    title: req.body.title,
    completed: false
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'Application is healthy'
  });
});

module.exports = app;

if (require.main === module) {
  app.listen(3000, () => {
    console.log('App running on port 3000');
  });
}
