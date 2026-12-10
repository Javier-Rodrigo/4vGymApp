const express = require('express');
const router = express.Router();
const monitors = require('../mock-data/monitors.json');
const activities = require('../mock-data/activities.json');

// GET /monitors
router.get('/', (req, res) => {
  res.json(monitors);
});

// POST /monitors
router.post('/', (req, res) => {
  const newMonitor = req.body;

  if (!newMonitor.name) {
    return res.status(400).json({ 'code': 21, 'description': 'The name is mandatory' });
  }

  newMonitor.id = Math.max(...monitors.map(m => m.id)) + 1;
  monitors.push(newMonitor);
  res.json(newMonitor);
});

// PUT /monitors/:monitorId
router.put('/:monitorId', (req, res) => {
  const index = monitors.findIndex(m => m.id == req.params.monitorId);
  if (index == -1) return res.status(404).json({ error: 'Monitor no encontrado' });

  monitors[index] = { ...req.body, id: monitors[index].id };
  res.json(monitors[index]);
});

// DELETE /monitors/:monitorId
router.delete('/:monitorId', (req, res) => {
  const index = monitors.findIndex(m => m.id == req.params.monitorId);
  if (index == -1) return res.status(404).json({ error: 'Monitor no encontrado' });

  const tieneActividades = activities.some(a => a.monitors.some(m => m.id == req.params.monitorId));
  if (tieneActividades) {
    return res.status(400).json({ 'code': 22, 'description': 'The monitor has activities' });
  }

  monitors.splice(index, 1);
  res.json({ ok: true });
});

module.exports = router;
