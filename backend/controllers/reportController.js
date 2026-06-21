const prisma = require('../prisma/client');

const toPublicUser = (user) => {
  const { password, ...rest } = user;
  return { ...rest, _id: user.id };
};

const getUserReports = async (req, res) => {
  try {
    const { startDate, endDate, role, status } = req.query;

    const where = {};

    if (startDate && endDate) {
      where.createdAt = { gte: new Date(startDate), lte: new Date(endDate) };
    }

    if (role && role !== 'all') where.role = role;

    if (status && status !== 'all') where.isActive = status === 'active';

    const users = await prisma.user.findMany({ where, orderBy: { createdAt: 'desc' } });

    const [totalUsers, activeUsers, coupleUsers, vendorUsers, adminUsers] = await Promise.all([
      prisma.user.count(),
      prisma.user.count({ where: { isActive: true } }),
      prisma.user.count({ where: { role: 'couple' } }),
      prisma.user.count({ where: { role: 'vendor' } }),
      prisma.user.count({ where: { role: 'admin' } }),
    ]);

    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const recentUsers = await prisma.user.count({ where: { createdAt: { gte: sevenDaysAgo } } });

    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const growthRaw = await prisma.user.findMany({
      where: { createdAt: { gte: sixMonthsAgo } },
      select: { createdAt: true },
    });

    const growthMap = {};
    growthRaw.forEach(({ createdAt }) => {
      const key = `${createdAt.getFullYear()}-${String(createdAt.getMonth() + 1).padStart(2, '0')}`;
      growthMap[key] = (growthMap[key] || 0) + 1;
    });
    const userGrowthFormatted = Object.entries(growthMap)
      .map(([month, count]) => ({ month, count }))
      .sort((a, b) => a.month.localeCompare(b.month));

    res.status(200).json({
      users: users.map(toPublicUser),
      stats: {
        total: {
          users: totalUsers,
          active: activeUsers,
          couples: coupleUsers,
          vendors: vendorUsers,
          admins: adminUsers,
          recentRegistrations: recentUsers,
        },
        growth: userGrowthFormatted,
      },
    });
  } catch (error) {
    console.error('Get user reports error:', error);
    res.status(500).json({ error: 'Server error while generating report' });
  }
};

const getProjectsReport = async (req, res) => {
  try {
    const { startDate, endDate, status } = req.query;

    const where = {};

    if (startDate && endDate) {
      where.createdAt = { gte: new Date(startDate), lte: new Date(endDate) };
    }

    const projects = await prisma.project.findMany({ where, orderBy: { createdAt: 'desc' } });

    const totalProjects = await prisma.project.count();

    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const growthRaw = await prisma.project.findMany({
      where: { createdAt: { gte: sixMonthsAgo } },
      select: { createdAt: true },
    });

    const growthMap = {};
    growthRaw.forEach(({ createdAt }) => {
      const key = `${createdAt.getFullYear()}-${String(createdAt.getMonth() + 1).padStart(2, '0')}`;
      growthMap[key] = (growthMap[key] || 0) + 1;
    });
    const projectGrowthFormatted = Object.entries(growthMap)
      .map(([month, count]) => ({ month, count }))
      .sort((a, b) => a.month.localeCompare(b.month));

    res.status(200).json({
      projects: projects.map((p) => ({ ...p, _id: p.id })),
      stats: {
        total: { projects: totalProjects },
        growth: projectGrowthFormatted,
      },
    });
  } catch (error) {
    console.error('Get projects report error:', error);
    res.status(500).json({ error: 'Server error while generating projects report' });
  }
};

module.exports = { getUserReports, getProjectsReport };
