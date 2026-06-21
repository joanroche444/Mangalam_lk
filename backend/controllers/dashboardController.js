const prisma = require('../prisma/client');

exports.getDashboardData = async (req, res) => {
  try {
    const userId = req.user.id;
    const now = Date.now();
    const last30 = new Date(now - 30 * 24 * 60 * 60 * 1000);

    const [allIncome, allExpenses, last30Income, last30Expenses, recentIncome, recentExpenses] =
      await Promise.all([
        prisma.income.findMany({ where: { userId } }),
        prisma.expense.findMany({ where: { userId } }),
        prisma.income.findMany({ where: { userId, date: { gte: last30 } }, orderBy: { date: 'desc' } }),
        prisma.expense.findMany({ where: { userId, date: { gte: last30 } }, orderBy: { date: 'desc' } }),
        prisma.income.findMany({ where: { userId }, orderBy: { date: 'desc' }, take: 4 }),
        prisma.expense.findMany({ where: { userId }, orderBy: { date: 'desc' }, take: 4 }),
      ]);

    const totalIncome = allIncome.reduce((sum, t) => sum + t.amount, 0);
    const totalExpenses = allExpenses.reduce((sum, t) => sum + t.amount, 0);
    const incomeLast30Days = last30Income.reduce((sum, t) => sum + t.amount, 0);
    const expensesLast30Days = last30Expenses.reduce((sum, t) => sum + t.amount, 0);

    const lastTransactions = [
      ...recentIncome.map((t) => ({ ...t, _id: t.id, type: 'income' })),
      ...recentExpenses.map((t) => ({ ...t, _id: t.id, type: 'expense' })),
    ].sort((a, b) => new Date(b.date) - new Date(a.date));

    res.json({
      totalBalance: totalIncome - totalExpenses,
      totalIncome,
      totalExpenses,
      last30DaysExpenses: {
        total: expensesLast30Days,
        transactions: last30Expenses.map((t) => ({ ...t, _id: t.id })),
      },
      last30DaysIncome: {
        total: incomeLast30Days,
        transactions: last30Income.map((t) => ({ ...t, _id: t.id })),
      },
      recentTransactions: lastTransactions,
    });
  } catch (error) {
    console.error('Error fetching dashboard data:', error);
    res.status(500).json({ message: 'Server Error', error });
  }
};
