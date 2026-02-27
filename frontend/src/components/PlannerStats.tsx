import React, { useMemo } from 'react';
import { useGetPlannerEntries } from '../hooks/useQueries';
import { BookOpen, CheckCircle, Target, TrendingUp } from 'lucide-react';

export default function PlannerStats() {
  const { data: entries = [] } = useGetPlannerEntries();

  const stats = useMemo(() => {
    const active = entries.filter(e => e.notes !== '__DELETED__');
    const completed = active.filter(e => e.completed);
    const subjects = new Set(active.map(e => e.subject)).size;
    const pct = active.length > 0 ? Math.round((completed.length / active.length) * 100) : 0;
    return { total: active.length, completed: completed.length, subjects, pct };
  }, [entries]);

  const items = [
    { icon: BookOpen, label: 'Total Tasks', value: stats.total, color: 'text-blue-500' },
    { icon: CheckCircle, label: 'Completed', value: stats.completed, color: 'text-green-500' },
    { icon: Target, label: 'Subjects', value: stats.subjects, color: 'text-purple-500' },
    { icon: TrendingUp, label: 'Progress', value: `${stats.pct}%`, color: 'text-primary' },
  ];

  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-3">
      {items.map(item => (
        <div key={item.label} className="planner-card p-3 text-center">
          <item.icon className={`w-5 h-5 mx-auto mb-1 ${item.color}`} />
          <div className="font-bold text-lg font-quicksand">{item.value}</div>
          <div className="text-xs text-muted-foreground font-medium">{item.label}</div>
        </div>
      ))}
    </div>
  );
}
