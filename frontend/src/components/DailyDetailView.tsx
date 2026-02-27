import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useGetPlannerEntries, useUpdatePlannerEntry, useDeletePlannerEntry } from '../hooks/useQueries';
import TaskForm from './TaskForm';
import { SUBJECT_COLORS } from '../lib/stickers';
import { Plus, Pencil, Trash2, Loader2, BookOpen } from 'lucide-react';
import type { PlannerEntry } from '../backend';

interface DailyDetailViewProps {
  date: string | null;
  onClose: () => void;
}

function formatDisplayDate(dateStr: string): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
}

export default function DailyDetailView({ date, onClose }: DailyDetailViewProps) {
  const [showForm, setShowForm] = useState(false);
  const [editingEntry, setEditingEntry] = useState<PlannerEntry | null>(null);
  const [deletingKey, setDeletingKey] = useState<string | null>(null);

  const { data: allEntries = [] } = useGetPlannerEntries();
  const updateMutation = useUpdatePlannerEntry();
  const deleteMutation = useDeletePlannerEntry();

  const entries = date
    ? allEntries.filter(e => e.date === date && e.notes !== '__DELETED__')
    : [];

  const handleToggleComplete = async (entry: PlannerEntry) => {
    await updateMutation.mutateAsync({
      date: entry.date,
      title: entry.title,
      subject: entry.subject,
      notes: entry.notes,
      completed: !entry.completed,
    });
  };

  const handleDelete = async (entry: PlannerEntry) => {
    const key = `${entry.date}-${entry.title}`;
    setDeletingKey(key);
    try {
      await deleteMutation.mutateAsync({
        date: entry.date,
        title: entry.title,
        subject: entry.subject,
        notes: entry.notes,
      });
    } finally {
      setDeletingKey(null);
    }
  };

  const handleEdit = (entry: PlannerEntry) => {
    setEditingEntry(entry);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingEntry(null);
  };

  const completedCount = entries.filter(e => e.completed).length;
  const totalCount = entries.length;

  return (
    <Dialog open={!!date} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-lg max-h-[90vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="font-quicksand text-lg">
            {date ? formatDisplayDate(date) : ''}
          </DialogTitle>
          {totalCount > 0 && (
            <div className="flex items-center gap-2 mt-1">
              <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all duration-500"
                  style={{ width: `${totalCount > 0 ? (completedCount / totalCount) * 100 : 0}%` }}
                />
              </div>
              <span className="text-xs text-muted-foreground font-semibold">
                {completedCount}/{totalCount} done
              </span>
            </div>
          )}
        </DialogHeader>

        <ScrollArea className="flex-1 -mx-1 px-1">
          {showForm ? (
            <div className="py-2">
              <h3 className="font-semibold mb-3 text-sm text-muted-foreground">
                {editingEntry ? 'Edit Task' : 'New Task'}
              </h3>
              <TaskForm
                date={date!}
                entry={editingEntry || undefined}
                onClose={handleCloseForm}
              />
            </div>
          ) : (
            <div className="space-y-2 py-2">
              {entries.length === 0 ? (
                <div className="text-center py-10 text-muted-foreground">
                  <BookOpen className="w-10 h-10 mx-auto mb-3 opacity-30" />
                  <p className="font-semibold">No tasks yet</p>
                  <p className="text-sm">Add your first task for this day!</p>
                </div>
              ) : (
                entries.map((entry) => {
                  const key = `${entry.date}-${entry.title}`;
                  const isDeleting = deletingKey === key;
                  const subjectColor = SUBJECT_COLORS[entry.subject] || SUBJECT_COLORS['Other'];

                  return (
                    <div
                      key={key}
                      className={`flex items-start gap-3 p-3 rounded-xl border transition-all ${
                        entry.completed ? 'bg-muted/40 opacity-70' : 'bg-card border-border/60'
                      }`}
                    >
                      <Checkbox
                        checked={entry.completed}
                        onCheckedChange={() => handleToggleComplete(entry)}
                        className="mt-0.5"
                        disabled={updateMutation.isPending}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <Badge className={`text-xs px-2 py-0 rounded-full font-semibold ${subjectColor} border-0`}>
                            {entry.subject}
                          </Badge>
                        </div>
                        <p className={`font-semibold text-sm ${entry.completed ? 'line-through text-muted-foreground' : ''}`}>
                          {entry.title}
                        </p>
                        {entry.notes && (
                          <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{entry.notes}</p>
                        )}
                      </div>
                      <div className="flex gap-1 shrink-0">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 rounded-lg"
                          onClick={() => handleEdit(entry)}
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 rounded-lg text-destructive hover:text-destructive"
                          onClick={() => handleDelete(entry)}
                          disabled={isDeleting}
                        >
                          {isDeleting ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <Trash2 className="w-3.5 h-3.5" />
                          )}
                        </Button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}
        </ScrollArea>

        {!showForm && (
          <div className="pt-3 border-t border-border/40">
            <Button
              onClick={() => setShowForm(true)}
              className="w-full rounded-xl font-semibold"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Task
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
