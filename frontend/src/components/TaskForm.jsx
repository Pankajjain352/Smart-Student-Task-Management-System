import React, { useState, useEffect } from 'react';
import {
  Calendar,
  Tag,
  AlertCircle,
  FileText,
  AlignLeft,
  Flag,
  CheckCircle,
  Loader2,
} from 'lucide-react';
import { CATEGORIES, PRIORITIES, STATUSES } from '../utils/constants';
import { toInputDateFormat } from '../utils/dateUtils';

const TaskForm = ({
  initialData = {},
  onSubmit,
  isSubmitting = false,
  submitText = 'Save Task',
  onCancel,
}) => {
  const [formData, setFormData] = useState({
    title: initialData.title || '',
    description: initialData.description || '',
    category: initialData.category || 'Assignment',
    priority: initialData.priority || 'Medium',
    status: initialData.status || 'Pending',
    dueDate: initialData.dueDate ? toInputDateFormat(initialData.dueDate) : '',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData && Object.keys(initialData).length > 0) {
      setFormData({
        title: initialData.title || '',
        description: initialData.description || '',
        category: initialData.category || 'Assignment',
        priority: initialData.priority || 'Medium',
        status: initialData.status || 'Pending',
        dueDate: initialData.dueDate ? toInputDateFormat(initialData.dueDate) : '',
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Task title is required';
    } else if (formData.title.trim().length < 3) {
      newErrors.title = 'Title must be at least 3 characters';
    } else if (formData.title.trim().length > 100) {
      newErrors.title = 'Title cannot exceed 100 characters';
    }

    if (!formData.dueDate) {
      newErrors.dueDate = 'Due date is mandatory for academic tracking';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label
          htmlFor="title"
          className="flex items-center gap-2 text-sm font-semibold text-slate-800 mb-1.5"
        >
          <FileText className="w-4 h-4 text-indigo-600" />
          <span>Task Title *</span>
        </label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="e.g., Complete CA-3 Full Stack Web Development Project"
          className={`w-full px-4 py-2.5 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 ${
            errors.title
              ? 'border-rose-300 focus:ring-rose-400 bg-rose-50/20'
              : 'border-slate-300 focus:ring-indigo-500 focus:border-indigo-500 bg-white'
          }`}
        />
        {errors.title && (
          <p className="mt-1 text-xs text-rose-600 font-medium flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            {errors.title}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="description"
          className="flex items-center gap-2 text-sm font-semibold text-slate-800 mb-1.5"
        >
          <AlignLeft className="w-4 h-4 text-indigo-600" />
          <span>Description</span>
        </label>
        <textarea
          id="description"
          name="description"
          rows={4}
          value={formData.description}
          onChange={handleChange}
          placeholder="Provide project objectives, teacher guidelines, notes, or subtasks..."
          className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white transition-all resize-y"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="category"
            className="flex items-center gap-2 text-sm font-semibold text-slate-800 mb-1.5"
          >
            <Tag className="w-4 h-4 text-indigo-600" />
            <span>Category *</span>
          </label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all cursor-pointer"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="priority"
            className="flex items-center gap-2 text-sm font-semibold text-slate-800 mb-1.5"
          >
            <Flag className="w-4 h-4 text-indigo-600" />
            <span>Priority Level *</span>
          </label>
          <select
            id="priority"
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all cursor-pointer"
          >
            {PRIORITIES.map((pri) => (
              <option key={pri} value={pri}>
                {pri} Priority
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="status"
            className="flex items-center gap-2 text-sm font-semibold text-slate-800 mb-1.5"
          >
            <CheckCircle className="w-4 h-4 text-indigo-600" />
            <span>Task Status *</span>
          </label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all cursor-pointer"
          >
            {STATUSES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="dueDate"
            className="flex items-center gap-2 text-sm font-semibold text-slate-800 mb-1.5"
          >
            <Calendar className="w-4 h-4 text-indigo-600" />
            <span>Due Date *</span>
          </label>
          <input
            type="date"
            id="dueDate"
            name="dueDate"
            value={formData.dueDate}
            onChange={handleChange}
            className={`w-full px-4 py-2.5 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 cursor-pointer ${
              errors.dueDate
                ? 'border-rose-300 focus:ring-rose-400 bg-rose-50/20'
                : 'border-slate-300 focus:ring-indigo-500 focus:border-indigo-500 bg-white'
            }`}
          />
          {errors.dueDate && (
            <p className="mt-1 text-xs text-rose-600 font-medium flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              {errors.dueDate}
            </p>
          )}
        </div>
      </div>

      <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className="px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
          >
            Cancel
          </button>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="px-6 py-2.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-xs transition-all flex items-center gap-2 cursor-pointer disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Saving...</span>
            </>
          ) : (
            <span>{submitText}</span>
          )}
        </button>
      </div>
    </form>
  );
};

export default TaskForm;
