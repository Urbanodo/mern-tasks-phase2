const Task = require('../models/Task');

const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.json({ tasks, count: tasks.length });
  } catch {
    res.status(500).json({ error: 'Erreur serveur.' });
  }
};

const createTask = async (req, res) => {
  const { title, description, dueDate, priority } = req.body;
  if (!title) return res.status(400).json({ error: 'Le titre est obligatoire.' });
  try {
    const task = await Task.create({ title, description, dueDate, priority });
    res.status(201).json({ task });
  } catch {
    res.status(500).json({ error: 'Erreur serveur.' });
  }
};

module.exports = { getTasks, createTask };
