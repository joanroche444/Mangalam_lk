const prisma = require('../prisma/client');

const assignSeat = async (req, res) => {
  try {
    const { projectId, seatIndex, guestName } = req.body;

    const project = await prisma.project.findUnique({ where: { id: projectId } });
    if (!project) return res.status(404).json({ error: 'Project not found' });
    if (project.userId !== req.user.id) return res.status(403).json({ error: 'Not authorized' });

    const idx = parseInt(seatIndex);
    const seat = await prisma.seating.upsert({
      where: { projectId_seatIndex: { projectId, seatIndex: idx } },
      update: { guestName },
      create: { projectId, seatIndex: idx, guestName },
    });
    res.status(201).json({ ...seat, _id: seat.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getSeating = async (req, res) => {
  try {
    const { projectId } = req.params;
    const project = await prisma.project.findUnique({ where: { id: projectId } });
    if (!project) return res.status(404).json({ error: 'Project not found' });
    if (project.userId !== req.user.id) return res.status(403).json({ error: 'Not authorized' });
    const seats = await prisma.seating.findMany({ where: { projectId } });
    res.json(seats.map((s) => ({ ...s, _id: s.id })));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const resetSeating = async (req, res) => {
  try {
    const { projectId } = req.params;

    const project = await prisma.project.findUnique({ where: { id: projectId } });
    if (!project) return res.status(404).json({ error: 'Project not found' });
    if (project.userId !== req.user.id) return res.status(403).json({ error: 'Not authorized' });

    await prisma.seating.deleteMany({ where: { projectId } });
    res.json({ message: 'Seating reset' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { assignSeat, getSeating, resetSeating };
