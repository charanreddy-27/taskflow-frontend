'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/lib/hooks';
import { createTask } from '@/lib/features/tasks/tasksSlice';
import { fetchCategories } from '@/lib/features/categories/categoriesSlice';
import TaskForm from '@/components/TaskForm';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import toast from 'react-hot-toast';
import type { TaskFormData } from '@/lib/types';

export default function NewTaskPage() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { loading } = useAppSelector((state) => state.tasks);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const handleSubmit = async (data: TaskFormData) => {
    try {
      const result = await dispatch(createTask(data));
      if (createTask.fulfilled.match(result)) {
        toast.success('Task created!');
        router.push('/dashboard');
      } else {
        const errorMsg = result.payload as string || 'Failed to create task';
        console.error('Task creation rejected:', errorMsg);
        toast.error(errorMsg);
      }
    } catch (err) {
      console.error('Task creation exception:', err);
      toast.error('Failed to create task');
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-indigo-600 mb-6 transition"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Dashboard
      </Link>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
        <h1 className="text-2xl font-bold text-slate-900 mb-6">Create New Task</h1>
        <TaskForm onSubmit={handleSubmit} loading={loading} submitLabel="Create Task" />
      </div>
    </div>
  );
}
