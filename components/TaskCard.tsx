'use client';

import { Task } from '@/lib/types';
import { Calendar, Flag, Edit3, Trash2, Circle, CheckCircle2, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const statusConfig = {
  todo: { label: 'To Do', bg: 'bg-slate-100', text: 'text-slate-700' },
  in_progress: { label: 'In Progress', bg: 'bg-blue-100', text: 'text-blue-700' },
  done: { label: 'Done', bg: 'bg-green-100', text: 'text-green-700' },
};

const priorityConfig = {
  low: { label: 'Low', bg: 'bg-green-100', text: 'text-green-700' },
  medium: { label: 'Medium', bg: 'bg-yellow-100', text: 'text-yellow-700' },
  high: { label: 'High', bg: 'bg-orange-100', text: 'text-orange-700' },
  urgent: { label: 'Urgent', bg: 'bg-red-100', text: 'text-red-700' },
};

interface TaskCardProps {
  task: Task;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: Task['status']) => void;
}

export default function TaskCard({ task, onDelete, onStatusChange }: TaskCardProps) {
  const status = statusConfig[task.status];
  const priority = priorityConfig[task.priority];

  const nextStatus: Record<Task['status'], Task['status']> = {
    todo: 'in_progress',
    in_progress: 'done',
    done: 'todo',
  };

  const nextStatusLabel: Record<Task['status'], string> = {
    todo: 'Start',
    in_progress: 'Complete',
    done: 'Reopen',
  };

  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return null;
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  // Compare dates at day level only — a task due today is NOT overdue
  const isOverdue = (() => {
    if (!task.due_date || task.status === 'done') return false;
    const due = new Date(task.due_date);
    const now = new Date();
    // Strip time: compare year-month-day only
    const dueDay = new Date(due.getFullYear(), due.getMonth(), due.getDate());
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return dueDay < today;
  })();

  return (
    <div className={`bg-white rounded-xl border ${task.status === 'done' ? 'border-green-200 bg-green-50/30' : 'border-slate-200'} p-5 hover:shadow-md transition-shadow`}>
      <div className="flex items-start gap-3">
        {/* Completion toggle button */}
        <button
          onClick={() => onStatusChange(task.id, task.status === 'done' ? 'todo' : 'done')}
          className={`mt-0.5 shrink-0 transition cursor-pointer ${
            task.status === 'done'
              ? 'text-green-500 hover:text-green-600'
              : 'text-slate-300 hover:text-green-500'
          }`}
          title={task.status === 'done' ? 'Mark as incomplete' : 'Mark as complete'}
        >
          {task.status === 'done' ? (
            <CheckCircle2 className="h-6 w-6" />
          ) : (
            <Circle className="h-6 w-6" />
          )}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-2">
            <button
              onClick={() => onStatusChange(task.id, nextStatus[task.status])}
              className={`text-xs font-medium px-2.5 py-1 rounded-full ${status.bg} ${status.text} hover:opacity-80 transition cursor-pointer inline-flex items-center gap-1`}
              title={`Click to ${nextStatusLabel[task.status].toLowerCase()}`}
            >
              {status.label}
              <ArrowRight className="h-3 w-3" />
            </button>
            <span
              className={`text-xs font-medium px-2.5 py-1 rounded-full ${priority.bg} ${priority.text} flex items-center gap-1`}
            >
              <Flag className="h-3 w-3" />
              {priority.label}
            </span>
            {task.categories && (
              <span
                className="text-xs font-medium px-2.5 py-1 rounded-full"
                style={{
                  backgroundColor: task.categories.color + '20',
                  color: task.categories.color,
                }}
              >
                {task.categories.name}
              </span>
            )}
          </div>

          <h3 className={`font-semibold text-slate-900 ${task.status === 'done' ? 'line-through opacity-60' : ''}`}>
            {task.title}
          </h3>

          {task.description && (
            <p className="text-sm text-slate-500 mt-1 line-clamp-2">{task.description}</p>
          )}

          {task.due_date && (
            <div
              className={`flex items-center gap-1 text-xs mt-3 ${
                isOverdue ? 'text-red-600 font-medium' : 'text-slate-400'
              }`}
            >
              <Calendar className="h-3.5 w-3.5" />
              {isOverdue && 'Overdue: '}
              {formatDate(task.due_date)}
            </div>
          )}
        </div>

        <div className="flex items-center gap-1">
          <Link
            href={`/tasks/${task.id}`}
            className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition"
          >
            <Edit3 className="h-4 w-4" />
          </Link>
          <button
            onClick={() => onDelete(task.id)}
            className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition cursor-pointer"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
