'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/lib/hooks';
import { fetchTask, updateTask, deleteTask, clearCurrentTask } from '@/lib/features/tasks/tasksSlice';
import { fetchCategories } from '@/lib/features/categories/categoriesSlice';
import TaskForm from '@/components/TaskForm';
import { ArrowLeft, Trash2, Loader2 } from 'lucide-react';
import Link from 'next/link';
import toast from 'react-hot-toast';
import type { TaskFormData } from '@/lib/types';

export default function EditTaskPage() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  const { currentTask, loading } = useAppSelector((state) => state.tasks);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    dispatch(fetchTask(id));
    dispatch(fetchCategories());

    return () => {
      dispatch(clearCurrentTask());
    };
  }, [dispatch, id]);

  const handleSubmit = async (data: TaskFormData) => {
    const result = await dispatch(updateTask({ id, data }));
    if (updateTask.fulfilled.match(result)) {
      toast.success('Task updated!');
      router.push('/dashboard');
    } else {
      toast.error('Failed to update task');
    }
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this task?')) return;
    setDeleting(true);
    const result = await dispatch(deleteTask(id));
    if (deleteTask.fulfilled.match(result)) {
      toast.success('Task deleted');
      router.push('/dashboard');
    } else {
      toast.error('Failed to delete task');
      setDeleting(false);
    }
  };

  if (!currentTask) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-6">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-indigo-600 transition"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>

        <button
          onClick={handleDelete}
          disabled={deleting}
          className="flex items-center gap-1 text-sm text-red-600 hover:text-red-700 transition cursor-pointer disabled:opacity-50"
        >
          {deleting ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Trash2 className="h-4 w-4" />
          )}
          Delete Task
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
        <h1 className="text-2xl font-bold text-slate-900 mb-6">Edit Task</h1>
        <TaskForm
          initialData={currentTask}
          onSubmit={handleSubmit}
          loading={loading}
          submitLabel="Update Task"
        />
      </div>
    </div>
  );
}
