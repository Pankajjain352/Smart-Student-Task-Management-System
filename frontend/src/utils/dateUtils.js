export const formatDate = (dateString) => {
  if (!dateString) return 'No date';
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return 'Invalid date';

  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

export const isOverdue = (dueDateString, status) => {
  if (!dueDateString || status === 'Completed') return false;
  const due = new Date(dueDateString);
  const now = new Date();
  due.setHours(23, 59, 59, 999);
  return due < now;
};

export const getDaysRemaining = (dueDateString, status) => {
  if (status === 'Completed') return { text: 'Completed', type: 'success' };
  if (!dueDateString) return { text: 'No deadline', type: 'normal' };

  const due = new Date(dueDateString);
  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const startOfDue = new Date(due.getFullYear(), due.getMonth(), due.getDate());

  const diffMs = startOfDue - startOfToday;
  const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    const daysAgo = Math.abs(diffDays);
    return {
      text: `Overdue by ${daysAgo} ${daysAgo === 1 ? 'day' : 'days'}`,
      type: 'danger',
    };
  }

  if (diffDays === 0) return { text: 'Due today!', type: 'warning' };
  if (diffDays === 1) return { text: 'Due tomorrow', type: 'warning' };
  if (diffDays <= 7) return { text: `Due in ${diffDays} days`, type: 'info' };
  return { text: `Due in ${diffDays} days`, type: 'normal' };
};

export const toInputDateFormat = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return '';
  return date.toISOString().split('T')[0];
};
