import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useCreatePlannerEntry, useUpdatePlannerEntry } from '../hooks/useQueries';
import { SUBJECTS } from '../lib/stickers';
import { Loader2 } from 'lucide-react';
import type { PlannerEntry } from '../backend';

interface TaskFormProps {
  date: string;
  entry?: PlannerEntry;
  onClose: () => void;
}

export default function TaskForm({ date, entry, onClose }: TaskFormProps) {
  const [subject, setSubject] = useState(entry?.subject || '');
  const [title, setTitle] = useState(entry?.title || '');
  const [notes, setNotes] = useState(entry?.notes === '__DELETED__' ? '' : (entry?.notes || ''));

  const createMutation = useCreatePlannerEntry();
  const updateMutation = useUpdatePlannerEntry();

  const isEditing = !!entry;
  const isPending = createMutation.isPending || updateMutation.isPending;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject || !title.trim()) return;

    try {
      if (isEditing) {
        await updateMutation.mutateAsync({
          date,
          title: entry.title,
          subject,
          notes,
          completed: entry.completed,
        });
      } else {
        await createMutation.mutateAsync({ date, subject, title: title.trim(), notes });
      }
      onClose();
    } catch {
      // Error handled by mutation
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label className="font-semibold text-sm">Subject *</Label>
        <Select value={subject} onValueChange={setSubject}>
          <SelectTrigger className="rounded-xl">
            <SelectValue placeholder="Choose subject..." />
          </SelectTrigger>
          <SelectContent>
            {SUBJECTS.map(s => (
              <SelectItem key={s} value={s}>{s}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label className="font-semibold text-sm">Task Title *</Label>
        <Input
          placeholder="e.g., Chapter 5 revision..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="rounded-xl"
          disabled={isEditing}
        />
        {isEditing && (
          <p className="text-xs text-muted-foreground">Title cannot be changed (used as identifier)</p>
        )}
      </div>

      <div className="space-y-2">
        <Label className="font-semibold text-sm">Notes</Label>
        <Textarea
          placeholder="Add notes, page numbers, reminders..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="rounded-xl resize-none"
          rows={3}
        />
      </div>

      <div className="flex gap-2 pt-2">
        <Button
          type="button"
          variant="outline"
          onClick={onClose}
          className="flex-1 rounded-xl"
          disabled={isPending}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          className="flex-1 rounded-xl font-semibold"
          disabled={!subject || !title.trim() || isPending}
        >
          {isPending ? (
            <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Saving...</>
          ) : (
            isEditing ? 'Update Task' : 'Add Task ✨'
          )}
        </Button>
      </div>
    </form>
  );
}
