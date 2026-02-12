'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useAppDispatch, useAppSelector } from '@/lib/hooks';
import { fetchTasks, deleteTask, updateTask } from '@/lib/features/tasks/tasksSlice';
import { fetchCategories } from '@/lib/features/categories/categoriesSlice';
import TaskCard from '@/components/TaskCard';
import TaskFilters from '@/components/TaskFilters';
import StatsCards from '@/components/StatsCards';
import { Plus, Loader2, Inbox } from 'lucide-react';
import toast from 'react-hot-toast';
import type { Task } from '@/lib/types';

export default function DashboardPage() {
  const dispatch = useAppDispatch();
  const { items: tasks, loading, filters } = useAppSelector((state) => state.tasks);
  const { user } = useAppSelector((state) => state.auth);

  // Load initial data
  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  // Fetch tasks when filters change (with debounce for search)
  useEffect(() => {
    const timeout = setTimeout(() => {
      dispatch(fetchTasks(filters));
    }, filters.search ? 300 : 0);
    return () => clearTimeout(timeout);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters.search, filters.status, filters.priority, dispatch]);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this task?')) return;
    const result = await dispatch(deleteTask(id));
    if (deleteTask.fulfilled.match(result)) {
      toast.success('Task deleted');
    } else {
      toast.error('Failed to delete task');
    }
  };

  const handleStatusChange = async (id: string, status: Task['status']) => {
    const result = await dispatch(updateTask({ id, data: { status } }));
    if (updateTask.fulfilled.match(result)) {
      toast.success(`Task marked as ${status.replace('_', ' ')}`);
      dispatch(fetchTasks(filters));
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Welcome{user?.full_name ? `, ${user.full_name}` : ''}!
          </h1>
          <p className="text-sm text-slate-500 mt-1">Here&apos;s your task overview</p>
        </div>
        <Link
          href="/tasks/new"
          className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-indigo-700 transition shadow-sm"
        >
          <Plus className="h-4 w-4" />
          New Task
        </Link>
      </div>

      {/* Stats */}
      <div className="mb-6">
        <StatsCards tasks={tasks} />
      </div>

      {/* Filters */}
      <div className="mb-6">
        <TaskFilters />
      </div>

      {/* Task List */}
      {loading && tasks.length === 0 ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
        </div>
      ) : tasks.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <Inbox className="h-16 w-16 text-slate-300 mb-4" />
          <h3 className="text-lg font-semibold text-slate-700">No tasks found</h3>
          <p className="text-sm text-slate-500 mt-1 mb-6">
            {filters.search || filters.status || filters.priority
              ? 'Try adjusting your filters'
              : 'Create your first task to get started'}
          </p>
          {!filters.search && !filters.status && !filters.priority && (
            <Link
              href="/tasks/new"
              className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-indigo-700 transition"
            >
              <Plus className="h-4 w-4" />
              Create Task
            </Link>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={handleDelete}
              onStatusChange={handleStatusChange}
            />
          ))}
        </div>
      )}
    </div>
  );
}
