const Task = require('../models/Task');

const getTasks = async (req, res, next) => {
  try {
    const { search, status, priority, category, overdue, sortBy, order } = req.query;
    const query = { user: req.user._id };

    if (search && search.trim() !== '') {
      const searchRegex = new RegExp(search.trim(), 'i');
      query.$or = [{ title: searchRegex }, { description: searchRegex }];
    }

    if (status && status !== 'All') query.status = status;
    if (priority && priority !== 'All') query.priority = priority;
    if (category && category !== 'All') query.category = category;

    if (overdue === 'true') {
      query.dueDate = { $lt: new Date() };
      query.status = { $ne: 'Completed' };
    }

    let sortOptions = {};
    const sortField = sortBy || 'dueDate';
    const sortOrder = order === 'desc' ? -1 : 1;
    sortOptions[sortField] = sortOrder;

    const tasks = await Task.find(query).sort(sortOptions);

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    next(error);
  }
};

const getTaskById = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    if (task.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized: You can only access your own tasks',
      });
    }

    res.status(200).json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
};

const createTask = async (req, res, next) => {
  try {
    const { title, description, category, priority, status, dueDate } = req.body;

    if (!title || title.trim() === '') {
      return res.status(400).json({ success: false, message: 'Please provide a task title' });
    }

    if (!dueDate) {
      return res.status(400).json({ success: false, message: 'Please provide a valid due date' });
    }

    const task = await Task.create({
      title: title.trim(),
      description: description ? description.trim() : '',
      category: category || 'Assignment',
      priority: priority || 'Medium',
      status: status || 'Pending',
      dueDate: new Date(dueDate),
      user: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

const updateTask = async (req, res, next) => {
  try {
    let task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    if (task.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized: You can only modify your own tasks',
      });
    }

    const { title, description, category, priority, status, dueDate } = req.body;

    if (title) task.title = title.trim();
    if (description !== undefined) task.description = description.trim();
    if (category) task.category = category;
    if (priority) task.priority = priority;
    if (status) task.status = status;
    if (dueDate) task.dueDate = new Date(dueDate);

    const updatedTask = await task.save();

    res.status(200).json({
      success: true,
      message: 'Task updated successfully',
      data: updatedTask,
    });
  } catch (error) {
    next(error);
  }
};

const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    if (task.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized: You can only delete your own tasks',
      });
    }

    await task.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Task removed successfully',
      data: { id: req.params.id },
    });
  } catch (error) {
    next(error);
  }
};

const getTaskStats = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const now = new Date();

    const tasks = await Task.find({ user: userId });

    const totalTasks = tasks.length;
    let pendingTasks = 0;
    let inProgressTasks = 0;
    let completedTasks = 0;
    let overdueTasks = 0;

    const byCategory = {
      Assignment: 0,
      Examination: 0,
      Project: 0,
      Personal: 0,
    };

    const byPriority = {
      High: 0,
      Medium: 0,
      Low: 0,
    };

    tasks.forEach((task) => {
      if (task.status === 'Pending') pendingTasks++;
      else if (task.status === 'In Progress') inProgressTasks++;
      else if (task.status === 'Completed') completedTasks++;

      if (task.dueDate < now && task.status !== 'Completed') {
        overdueTasks++;
      }

      if (byCategory[task.category] !== undefined) byCategory[task.category]++;
      if (byPriority[task.priority] !== undefined) byPriority[task.priority]++;
    });

    const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

    const recentTasks = await Task.find({ user: userId }).sort({ createdAt: -1 }).limit(5);
    const upcomingDeadlines = await Task.find({
      user: userId,
      status: { $ne: 'Completed' },
      dueDate: { $gte: now },
    }).sort({ dueDate: 1 }).limit(5);

    res.status(200).json({
      success: true,
      data: {
        totalTasks,
        pendingTasks,
        inProgressTasks,
        completedTasks,
        overdueTasks,
        completionRate,
        byCategory,
        byPriority,
        recentTasks,
        upcomingDeadlines,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  getTaskStats,
};
