import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { taskAPI } from '../services/api';
import {
  CheckSquare,
  Clock,
  Hourglass,
  CheckCircle2,
  AlertTriangle,
  Plus,
  ArrowRight,
  TrendingUp,
  Calendar,
  Layers,
  Flag,
  Loader2,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';
import DashboardCard from '../components/DashboardCard';
import Alert from '../components/Alert';
import { formatDate, getDaysRemaining } from '../utils/dateUtils';
import { CATEGORY_COLORS, PRIORITY_COLORS } from '../utils/constants';

const DashboardPage = () => {
  const { user } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchStats = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await taskAPI.getStats();
      if (response && response.success) {
        setStats(response.data);
      }
    } catch (err) {
      setError(err.message || 'Failed to load dashboard statistics from database');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  const todayFormatted = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />

      <div className="flex-1 flex">
        <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

        <main className="flex-1 lg:pl-64 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
          {/* Welcome Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-2 text-indigo-600 text-xs font-bold uppercase tracking-wider mb-1">
                <Sparkles className="w-4 h-4" />
                <span>{todayFormatted}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Welcome back, {user?.name?.split(' ')[0] || 'Student'}! 👋
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-slate-500">
                Here is an overview of your academic tasks, semester deadlines, and progress.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={fetchStats}
                disabled={loading}
                className="p-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 transition-colors cursor-pointer"
                title="Refresh Metrics"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              </button>

              <Link
                to="/tasks/add"
                className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white text-xs font-bold rounded-xl shadow-xs flex items-center gap-2 transition-all cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>New Task</span>
              </Link>
            </div>
          </div>

          {error && (
            <Alert
              type="error"
              message={error}
              onClose={() => setError('')}
              className="mb-6"
            />
          )}

          {loading && !stats ? (
            <div className="flex flex-col items-center justify-center py-24">
              <Loader2 className="w-10 h-10 text-indigo-600 animate-spin mb-4" />
              <p className="text-slate-600 font-medium text-sm">
                Calculating metrics from MongoDB records...
              </p>
            </div>
          ) : stats ? (
            <div className="space-y-8">
              {/* Metric Cards Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
                <DashboardCard
                  title="Total Tasks"
                  value={stats.totalTasks}
                  icon={CheckSquare}
                  variant="indigo"
                  subtitle="All registered items"
                />
                <DashboardCard
                  title="Pending"
                  value={stats.pendingTasks}
                  icon={Clock}
                  variant="amber"
                  subtitle="Awaiting action"
                />
                <DashboardCard
                  title="In Progress"
                  value={stats.inProgressTasks}
                  icon={Hourglass}
                  variant="blue"
                  subtitle="Currently working"
                />
                <DashboardCard
                  title="Completed"
                  value={stats.completedTasks}
                  icon={CheckCircle2}
                  variant="emerald"
                  subtitle="Successfully finished"
                />
                <DashboardCard
                  title="Overdue"
                  value={stats.overdueTasks}
                  icon={AlertTriangle}
                  variant="rose"
                  subtitle="Requires immediate attention"
                />
              </div>

              {/* Progress Bar & Workload Distribution */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-1 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Academic Completion
                      </span>
                      <span className="text-sm font-extrabold text-indigo-600">
                        {stats.completionRate}%
                      </span>
                    </div>

                    <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden mt-2">
                      <div
                        className="h-full bg-gradient-to-r from-indigo-500 to-blue-500 rounded-full transition-all duration-500"
                        style={{ width: `${stats.completionRate}%` }}
                      />
                    </div>

                    <p className="mt-4 text-xs text-slate-500 leading-relaxed">
                      You have completed{' '}
                      <span className="font-bold text-slate-800">
                        {stats.completedTasks}
                      </span>{' '}
                      out of{' '}
                      <span className="font-bold text-slate-800">{stats.totalTasks}</span>{' '}
                      assigned academic tasks.
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                    <span>Performance Status:</span>
                    <span
                      className={`font-bold px-2 py-0.5 rounded-full ${
                        stats.completionRate >= 75
                          ? 'bg-emerald-100 text-emerald-800'
                          : stats.completionRate >= 40
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {stats.completionRate >= 75
                        ? 'Excellent 🌟'
                        : stats.completionRate >= 40
                        ? 'On Track 🚀'
                        : 'Action Needed ⚠️'}
                    </span>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
                  <div className="flex items-center gap-2 mb-4 text-slate-800 font-bold text-sm">
                    <Layers className="w-4 h-4 text-indigo-600" />
                    <span>Tasks by Category</span>
                  </div>

                  <div className="space-y-3">
                    {Object.entries(stats.byCategory || {}).map(([cat, count]) => {
                      const color = CATEGORY_COLORS[cat] || CATEGORY_COLORS.Assignment;
                      const percentage =
                        stats.totalTasks > 0
                          ? Math.round((count / stats.totalTasks) * 100)
                          : 0;
                      return (
                        <div key={cat} className="space-y-1">
                          <div className="flex items-center justify-between text-xs font-semibold">
                            <span className="flex items-center gap-2">
                              <span className={`w-2 h-2 rounded-full ${color.dot}`} />
                              <span>{cat}</span>
                            </span>
                            <span className="text-slate-500">
                              {count} ({percentage}%)
                            </span>
                          </div>
                          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <div
                              className={`h-full ${color.dot}`}
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
                  <div className="flex items-center gap-2 mb-4 text-slate-800 font-bold text-sm">
                    <Flag className="w-4 h-4 text-indigo-600" />
                    <span>Tasks by Priority</span>
                  </div>

                  <div className="space-y-3">
                    {Object.entries(stats.byPriority || {}).map(([pri, count]) => {
                      const priStyle = PRIORITY_COLORS[pri] || PRIORITY_COLORS.Medium;
                      const percentage =
                        stats.totalTasks > 0
                          ? Math.round((count / stats.totalTasks) * 100)
                          : 0;
                      return (
                        <div key={pri} className="space-y-1">
                          <div className="flex items-center justify-between text-xs font-semibold">
                            <span className="flex items-center gap-2">
                              <span className={`w-2 h-2 rounded-full ${priStyle.dot}`} />
                              <span>{pri} Priority</span>
                            </span>
                            <span className="text-slate-500">
                              {count} ({percentage}%)
                            </span>
                          </div>
                          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <div
                              className={`h-full ${priStyle.dot}`}
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Upcoming Deadlines & Recent Tasks */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
                  <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
                    <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                      <Calendar className="w-4 h-4 text-indigo-600" />
                      <span>Upcoming Deadlines</span>
                    </div>
                    <Link
                      to="/tasks"
                      className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
                    >
                      <span>View All</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  {stats.upcomingDeadlines && stats.upcomingDeadlines.length > 0 ? (
                    <div className="space-y-3">
                      {stats.upcomingDeadlines.map((item) => {
                        const remaining = getDaysRemaining(item.dueDate, item.status);
                        const categoryStyle =
                          CATEGORY_COLORS[item.category] || CATEGORY_COLORS.Assignment;
                        return (
                          <div
                            key={item._id}
                            className="p-3.5 rounded-xl border border-slate-100 hover:border-indigo-100 bg-slate-50/50 flex items-center justify-between gap-3 transition-colors"
                          >
                            <div className="space-y-1 overflow-hidden">
                              <h4 className="text-xs font-bold text-slate-900 truncate">
                                {item.title}
                              </h4>
                              <div className="flex items-center gap-2 text-[11px] text-slate-500">
                                <span className={`px-2 py-0.5 rounded-md font-semibold border ${categoryStyle.bg} ${categoryStyle.text} ${categoryStyle.border}`}>
                                  {item.category}
                                </span>
                                <span>Due: {formatDate(item.dueDate)}</span>
                              </div>
                            </div>

                            <span
                              className={`shrink-0 px-2.5 py-1 rounded-full text-xs font-bold ${
                                remaining.type === 'danger'
                                  ? 'bg-rose-100 text-rose-800'
                                  : remaining.type === 'warning'
                                  ? 'bg-amber-100 text-amber-800'
                                  : 'bg-indigo-100 text-indigo-800'
                              }`}
                            >
                              {remaining.text}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-slate-400 text-xs">
                      No upcoming deadlines. Great job staying ahead! 🎉
                    </div>
                  )}
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
                  <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
                    <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                      <Clock className="w-4 h-4 text-indigo-600" />
                      <span>Recently Created Tasks</span>
                    </div>
                    <Link
                      to="/tasks"
                      className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
                    >
                      <span>Manage All</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  {stats.recentTasks && stats.recentTasks.length > 0 ? (
                    <div className="space-y-3">
                      {stats.recentTasks.map((item) => (
                        <div
                          key={item._id}
                          className="p-3.5 rounded-xl border border-slate-100 hover:border-indigo-100 bg-slate-50/50 flex items-center justify-between gap-3 transition-colors"
                        >
                          <div className="space-y-1 overflow-hidden">
                            <h4 className="text-xs font-bold text-slate-900 truncate">
                              {item.title}
                            </h4>
                            <div className="flex items-center gap-2 text-[11px] text-slate-500">
                              <span>Added {formatDate(item.createdAt)}</span>
                              <span>•</span>
                              <span>{item.category}</span>
                            </div>
                          </div>

                          <span
                            className={`shrink-0 px-2.5 py-1 rounded-full text-xs font-semibold ${
                              item.status === 'Completed'
                                ? 'bg-emerald-100 text-emerald-800'
                                : item.status === 'In Progress'
                                ? 'bg-blue-100 text-blue-800'
                                : 'bg-yellow-100 text-yellow-800'
                            }`}
                          >
                            {item.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-slate-400 text-xs">
                      No tasks found in your database. Click "+ New Task" to begin!
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : null}
        </main>
      </div>

      <Footer />
    </div>
  );
};

export default DashboardPage;
