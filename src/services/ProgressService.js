const Goal = require('../models/Goal');
const Action = require('../models/Action');
const Milestone = require('../models/Milestone');
const Routine = require('../models/Routine');

function startOfWeek(date) {
  const d = new Date(date);
  const day = d.getDay() === 0 ? 7 : d.getDay();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - (day - 1));
  return d;
}

/** Mirrors the shape of the Flutter `ProgressSnapshot` model. */
class ProgressService {
  async getSummary(userId) {
    const now = new Date();
    const weekStart = startOfWeek(now);
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);

    const [goals, weekActions, monthActions, completedMilestones, routines] = await Promise.all([
      Goal.find({ user: userId }),
      Action.find({ user: userId, dueDate: { $gte: weekStart } }),
      Action.find({ user: userId, dueDate: { $gte: monthStart } }),
      Milestone.countDocuments({ user: userId, isCompleted: true }),
      Routine.find({ user: userId, isActive: true }),
    ]);

    const weeklyCompletionRate = rate(weekActions);
    const monthlyCompletionRate = rate(monthActions);

    const completedGoals = goals.filter((g) => g.status === 'completed').length;
    const goalCompletionPercent = goals.length ? completedGoals / goals.length : 0;

    const currentStreak = routines.reduce((max, r) => Math.max(max, r.currentStreak), 0);

    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    const recentActions = await Action.find({
      user: userId,
      dueDate: { $gte: thirtyDaysAgo, $lte: now },
    });
    const consistencyPercent = rate(recentActions);

    const completedActionsAllTime = await Action.find({ user: userId, isCompleted: true });
    const timeInvestedMinutes = completedActionsAllTime.reduce(
      (sum, a) => sum + (a.durationMinutes || 0),
      0
    );

    return {
      weeklyCompletionRate,
      monthlyCompletionRate,
      completedActions: completedActionsAllTime.length,
      completedMilestones,
      goalCompletionPercent,
      currentStreak,
      consistencyPercent,
      timeInvestedMinutes,
      computedAt: now.toISOString(),
    };
  }
}

function rate(actions) {
  if (actions.length === 0) return 0;
  const completed = actions.filter((a) => a.isCompleted).length;
  return completed / actions.length;
}

module.exports = new ProgressService();
