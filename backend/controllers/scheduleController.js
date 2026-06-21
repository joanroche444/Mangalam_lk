const prisma = require('../prisma/client');

const createSchedule = async (req, res) => {
  try {
    const { projectId, time, event, duration } = req.body;

    const project = await prisma.project.findUnique({ where: { id: projectId } });
    if (!project) return res.status(404).json({ error: 'Project not found' });
    if (project.userId !== req.user.id) return res.status(403).json({ error: 'Not authorized' });

    const schedule = await prisma.schedule.create({
      data: { projectId, time, event, duration },
    });
    res.status(201).json({ ...schedule, _id: schedule.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getAllSchedules = async (req, res) => {
  try {
    const userProjects = await prisma.project.findMany({
      where: { userId: req.user.id },
      select: { id: true },
    });
    const projectIds = userProjects.map((p) => p.id);
    const schedules = await prisma.schedule.findMany({
      where: { projectId: { in: projectIds } },
    });
    res.json(schedules.map((s) => ({ ...s, _id: s.id })));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getSchedules = async (req, res) => {
  try {
    const { projectId } = req.params;
    const project = await prisma.project.findUnique({ where: { id: projectId } });
    if (!project) return res.status(404).json({ error: 'Project not found' });
    if (project.userId !== req.user.id) return res.status(403).json({ error: 'Not authorized' });
    const schedules = await prisma.schedule.findMany({ where: { projectId } });
    res.json(schedules.map((s) => ({ ...s, _id: s.id })));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const deleteSchedule = async (req, res) => {
  try {
    const schedule = await prisma.schedule.findUnique({ where: { id: req.params.id } });
    if (!schedule) return res.status(404).json({ error: 'Schedule not found' });

    const project = await prisma.project.findUnique({ where: { id: schedule.projectId } });
    if (project.userId !== req.user.id) return res.status(403).json({ error: 'Not authorized' });

    await prisma.schedule.delete({ where: { id: req.params.id } });
    res.json({ message: 'Schedule deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { createSchedule, getAllSchedules, getSchedules, deleteSchedule };
