import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { taskAPI } from '../services/api';
import { PlusCircle, ArrowLeft } from 'lucide-react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';
import TaskForm from '../components/TaskForm';
import Alert from '../components/Alert';

const AddTaskPage = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleCreateTask = async (formData) => {
    setIsSubmitting(true);
    setError('');

    try {
      const response = await taskAPI.createTask(formData);
      if (response && response.success) {
        navigate('/tasks');
      } else {
        setError(response.message || 'Failed to create task');
      }
    } catch (err) {
      setError(err.message || 'Error occurred while saving task to the database');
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
              <PlusCircle className="w-4 h-4" />
              <span>New Academic Entry</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Create New Task
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-slate-500">
              Add assignments, project milestones, examination preparations, or personal study goals.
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

          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs">
            <TaskForm
              onSubmit={handleCreateTask}
              isSubmitting={isSubmitting}
              submitText="Create Academic Task"
              onCancel={() => navigate('/tasks')}
            />
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
};

export default AddTaskPage;
