import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { taskAPI } from '../services/api';
import { Edit2, ArrowLeft, Loader2, AlertCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';
import TaskForm from '../components/TaskForm';
import Alert from '../components/Alert';

const EditTaskPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [taskData, setTaskData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchTask = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await taskAPI.getTaskById(id);
        if (response && response.success) {
          setTaskData(response.data);
        } else {
          setError(response.message || 'Task not found');
        }
      } catch (err) {
        setError(err.message || 'Failed to retrieve task details from server');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchTask();
    }
  }, [id]);

  const handleUpdateTask = async (formData) => {
    setIsSubmitting(true);
    setError('');

    try {
      const response = await taskAPI.updateTask(id, formData);
      if (response && response.success) {
        navigate('/tasks');
      } else {
        setError(response.message || 'Failed to update task');
      }
    } catch (err) {
      setError(err.message || 'Error occurred while updating task');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />

      <div className="flex-1 flex">
        <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

        <main className="flex-1 lg:pl-64 p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto w-full">
          <div className="mb-6">
            <Link
              to="/tasks"
              className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-indigo-600 transition-colors mb-3"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to All Tasks</span>
            </Link>
            <div className="flex items-center gap-2 text-indigo-600 text-xs font-bold uppercase tracking-wider mb-1">
              <Edit2 className="w-4 h-4" />
              <span>Modify Task</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Edit Academic Task
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-slate-500">
              Update task status, deadline date, priority, or category.
            </p>
          </div>

          {error && (
            <Alert
              type="error"
              message={error}
              onClose={() => setError('')}
              className="mb-6"
            />
          )}

          {loading ? (
            <div className="bg-white rounded-3xl border border-slate-200 p-16 flex flex-col items-center justify-center">
              <Loader2 className="w-8 h-8 text-indigo-600 animate-spin mb-3" />
              <p className="text-xs font-semibold text-slate-600">
                Fetching task information from database...
              </p>
            </div>
          ) : taskData ? (
            <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs">
              <TaskForm
                initialData={taskData}
                onSubmit={handleUpdateTask}
                isSubmitting={isSubmitting}
                submitText="Update Task Details"
                onCancel={() => navigate('/tasks')}
              />
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center">
              <AlertCircle className="w-12 h-12 text-rose-500 mx-auto mb-3" />
              <h3 className="text-base font-bold text-slate-900">Task Not Found</h3>
              <p className="text-xs text-slate-500 mt-1 mb-4">
                The requested task could not be retrieved or has been removed.
              </p>
              <Link
                to="/tasks"
                className="px-4 py-2 text-xs font-bold text-white bg-indigo-600 rounded-xl"
              >
                Return to Task List
              </Link>
            </div>
          )}
        </main>
      </div>

      <Footer />
    </div>
  );
};

export default EditTaskPage;
