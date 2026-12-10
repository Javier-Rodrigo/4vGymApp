const express = require('express');
const router = express.Router();
const activities = require('../mock-data/activities.json');
const activityTypes = require('../mock-data/activity-types.json');
const monitors = require('../mock-data/monitors.json');

function crearActividad(body) {
  return {
    activity_type: activityTypes.find(t => t.id == body.activity_type_id),
    monitors: body.monitors_id.map(id => monitors.find(m => m.id == id)),
    date_start: body.date_start,
    date_end: body.date_end
  };
}

// GET /activities?date=dd-MM-yyyy
router.get('/', (req, res) => {
  if (!req.query.date) return res.json(activities);

  const [dia, mes, anio] = req.query.date.split('-');
  res.json(activities.filter(a => a.date_start.startsWith(`${anio}-${mes}-${dia}`)));
});

// POST /activities
router.post('/', (req, res) => {
  const newActivity = { id: Math.max(...activities.map(a => a.id)) + 1, ...crearActividad(req.body) };
  activities.push(newActivity);
  res.json(newActivity);
});

// PUT /activities/:activityId
router.put('/:activityId', (req, res) => {
  const index = activities.findIndex(a => a.id == req.params.activityId);
  if (index == -1) return res.status(404).json({ error: 'Actividad no encontrada' });

  activities[index] = { id: activities[index].id, ...crearActividad(req.body) };
  res.json(activities[index]);
});

// DELETE /activities/:activityId
router.delete('/:activityId', (req, res) => {
  const index = activities.findIndex(a => a.id == req.params.activityId);
  if (index == -1) return res.status(404).json({ error: 'Actividad no encontrada' });

  activities.splice(index, 1);
  res.json({ ok: true });
});

module.exports = router;
