'use client';

import { Task } from '@/lib/types';
import { CheckCircle2, Clock, ListTodo, BarChart3 } from 'lucide-react';

interface StatsCardsProps {
  tasks: Task[];
}

export default function StatsCards({ tasks }: StatsCardsProps) {
  const total = tasks.length;
  const todo = tasks.filter((t) => t.status === 'todo').length;
  const inProgress = tasks.filter((t) => t.status === 'in_progress').length;
  const done = tasks.filter((t) => t.status === 'done').length;

  const stats = [
    {
      label: 'Total Tasks',
      value: total,
      icon: BarChart3,
      bg: 'bg-indigo-50',
      iconColor: 'text-indigo-600',
    },
    {
      label: 'To Do',
      value: todo,
      icon: ListTodo,
      bg: 'bg-slate-50',
      iconColor: 'text-slate-600',
    },
    {
      label: 'In Progress',
      value: inProgress,
      icon: Clock,
      bg: 'bg-blue-50',
      iconColor: 'text-blue-600',
    },
    {
      label: 'Completed',
      value: done,
      icon: CheckCircle2,
      bg: 'bg-green-50',
      iconColor: 'text-green-600',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className={`${stat.bg} rounded-xl p-5 border border-slate-100`}
        >
          <div className="flex items-center gap-3">
            <stat.icon className={`h-8 w-8 ${stat.iconColor}`} />
            <div>
              <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
              <p className="text-xs text-slate-500 font-medium">{stat.label}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
