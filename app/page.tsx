import Link from 'next/link';
import { CheckCircle2, Shield, Zap, BarChart3, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="bg-gradient-to-b from-white to-slate-50">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
            <Zap className="h-4 w-4" />
            Organize your work effortlessly
          </div>
          <h1 className="text-5xl sm:text-6xl font-extrabold text-slate-900 leading-tight tracking-tight">
            Manage your tasks
            <span className="text-indigo-600"> with clarity</span>
          </h1>
          <p className="mt-6 text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
            TaskFlow helps you organize, prioritize, and track your tasks in one beautiful
            workspace. Stay focused on what matters most.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/register"
              className="flex items-center gap-2 bg-indigo-600 text-white px-8 py-3.5 rounded-xl font-semibold text-lg hover:bg-indigo-700 transition shadow-lg shadow-indigo-200"
            >
              Get Started Free
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/login"
              className="text-slate-600 font-medium px-8 py-3.5 rounded-xl hover:bg-slate-100 transition"
            >
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900">
            Everything you need to stay productive
          </h2>
          <p className="mt-3 text-slate-500">
            Simple yet powerful features to keep your work on track.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: CheckCircle2,
              title: 'Task Management',
              desc: 'Create, organize, and track tasks with status, priority, due dates, and categories.',
              color: 'text-indigo-600',
              bg: 'bg-indigo-50',
            },
            {
              icon: Shield,
              title: 'Secure & Private',
              desc: 'Your data is protected with Supabase authentication and row-level security policies.',
              color: 'text-green-600',
              bg: 'bg-green-50',
            },
            {
              icon: BarChart3,
              title: 'Dashboard & Insights',
              desc: 'Get a clear overview of your tasks with stats cards, filters, and search functionality.',
              color: 'text-orange-600',
              bg: 'bg-orange-50',
            },
          ].map((feature) => (
            <div
              key={feature.title}
              className="bg-white rounded-2xl p-8 border border-slate-100 hover:shadow-lg transition-shadow"
            >
              <div className={`${feature.bg} w-12 h-12 rounded-xl flex items-center justify-center mb-5`}>
                <feature.icon className={`h-6 w-6 ${feature.color}`} />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">{feature.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center text-sm text-slate-500">
          &copy; {new Date().getFullYear()} TaskFlow. Built with Next.js, Express.js &amp; Supabase.
        </div>
      </footer>
    </div>
  );
}
