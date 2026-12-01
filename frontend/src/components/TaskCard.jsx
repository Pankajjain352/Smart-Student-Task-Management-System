import React from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  Edit2,
  Trash2,
  AlertTriangle,
} from 'lucide-react';
import {
  CATEGORY_COLORS,
  PRIORITY_COLORS,
  STATUS_COLORS,
} from '../utils/constants';
import { formatDate, isOverdue, getDaysRemaining } from '../utils/dateUtils';

const TaskCard = ({ task, onStatusChange, onDelete }) => {
  const overdue = isOverdue(task.dueDate, task.status);
  const remaining = getDaysRemaining(task.dueDate, task.status);

  const categoryStyle = CATEGORY_COLORS[task.category] || CATEGORY_COLORS.Assignment;
  const priorityStyle = PRIORITY_COLORS[task.priority] || PRIORITY_COLORS.Medium;
  const statusStyle = STATUS_COLORS[task.status] || STATUS_COLORS.Pending;

  return (
    <div
      className={`group relative bg-white rounded-2xl border p-5 transition-all duration-200 hover:shadow-md ${
        overdue
          ? 'border-rose-300 ring-1 ring-rose-100'
          : task.status === 'Completed'
          ? 'border-emerald-200 bg-emerald-50/20'
          : 'border-slate-200 hover:border-indigo-200'
      }`}
    >
      <div className="flex items-center justify-between gap-2 mb-3">
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${categoryStyle.bg} ${categoryStyle.text} ${categoryStyle.border}`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${categoryStyle.dot}`} />
          {task.category}
        </span>

        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${priorityStyle.badge}`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${priorityStyle.dot}`} />
          {task.priority} Priority
        </span>
      </div>

      <h4
        className={`text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-2 ${
          task.status === 'Completed' ? 'line-through text-slate-500' : ''
        }`}
      >
        {task.title}
      </h4>

      <p className="mt-1.5 text-xs text-slate-600 line-clamp-2 leading-relaxed">
        {task.description || 'No additional description provided.'}
      </p>

      {overdue && (
        <div className="mt-3 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-rose-50 text-rose-700 text-xs font-semibold border border-rose-200">
          <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
          <span>{remaining.text}</span>
        </div>
      )}

      <div className="my-4 border-t border-slate-100" />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div
          className={`flex items-center gap-1.5 font-medium ${
            overdue
              ? 'text-rose-600'
              : task.status === 'Completed'
              ? 'text-emerald-600'
              : 'text-slate-500'
          }`}
          title={`Due date: ${formatDate(task.dueDate)}`}
        >
          <Calendar className="w-3.5 h-3.5 shrink-0" />
          <span>{formatDate(task.dueDate)}</span>
          {!overdue && task.status !== 'Completed' && (
            <span className="text-[11px] text-slate-400">({remaining.text})</span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <select
            value={task.status}
            onChange={(e) => onStatusChange && onStatusChange(task._id, e.target.value)}
            className={`text-xs font-semibold rounded-lg px-2.5 py-1 border transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500 ${statusStyle.badge}`}
          >
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
        <Link
          to={`/tasks/edit/${task._id}`}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
          title="Edit Task"
        >
          <Edit2 className="w-3.5 h-3.5" />
          <span>Edit</span>
        </Link>

        <button
          type="button"
          onClick={() => onDelete && onDelete(task)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
          title="Delete Task"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Delete</span>
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
