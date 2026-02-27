import React, { useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { useGetPlannerEntries } from '../hooks/useQueries';
import { useGetStickerPlacements } from '../hooks/useQueries';
import { useStickerPlacement } from '../context/StickerPlacementContext';
import { ALL_STICKERS, PLANNER_START, PLANNER_END, formatDate, isInPlannerRange } from '../lib/stickers';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface MonthlyCalendarProps {
  currentYear: number;
  currentMonth: number; // 0-indexed
  onNavigate: (year: number, month: number) => void;
  onDateClick: (date: string) => void;
}

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];
const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function DayCell({
  date,
  dateStr,
  isToday,
  isInRange,
  taskCount,
  completedCount,
  stickers,
  isPlacementMode,
  onDateClick,
}: {
  date: Date;
  dateStr: string;
  isToday: boolean;
  isInRange: boolean;
  taskCount: number;
  completedCount: number;
  stickers: string[];
  isPlacementMode: boolean;
  onDateClick: (date: string) => void;
}) {
  const completionPct = taskCount > 0 ? (completedCount / taskCount) * 100 : 0;

  return (
    <div
      onClick={() => isInRange && onDateClick(dateStr)}
      className={`
        planner-day-cell p-1.5 select-none
        ${isToday ? 'today' : ''}
        ${!isInRange ? 'outside-range' : ''}
        ${isPlacementMode && isInRange ? 'placement-mode' : ''}
      `}
    >
      {/* Date number */}
      <div className={`
        text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full mb-1
        ${isToday ? 'bg-primary text-primary-foreground' : 'text-foreground'}
      `}>
        {date.getDate()}
      </div>

      {/* Stickers */}
      {stickers.length > 0 && (
        <div className="flex flex-wrap gap-0.5 mb-1">
          {stickers.slice(0, 3).map((emoji, i) => (
            <span key={i} className="text-sm leading-none">{emoji}</span>
          ))}
          {stickers.length > 3 && (
            <span className="text-xs text-muted-foreground">+{stickers.length - 3}</span>
          )}
        </div>
      )}

      {/* Task count */}
      {taskCount > 0 && (
        <div className="space-y-0.5">
          <div className="text-xs text-muted-foreground font-medium">
            {completedCount}/{taskCount}
          </div>
          <div className="h-1 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all"
              style={{ width: `${completionPct}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

// Separate component to fetch sticker placements per date
function DayCellWithStickers({
  date,
  dateStr,
  isToday,
  isInRange,
  taskCount,
  completedCount,
  isPlacementMode,
  onDateClick,
}: Omit<React.ComponentProps<typeof DayCell>, 'stickers'>) {
  const { data: placements = [] } = useGetStickerPlacements(isInRange ? dateStr : '');

  const stickers = useMemo(() => {
    return placements.map(p => {
      const def = ALL_STICKERS.find(s => s.id === p.stickerId);
      return def?.emoji || '⭐';
    });
  }, [placements]);

  return (
    <DayCell
      date={date}
      dateStr={dateStr}
      isToday={isToday}
      isInRange={isInRange}
      taskCount={taskCount}
      completedCount={completedCount}
      stickers={stickers}
      isPlacementMode={isPlacementMode}
      onDateClick={onDateClick}
    />
  );
}

export default function MonthlyCalendar({ currentYear, currentMonth, onNavigate, onDateClick }: MonthlyCalendarProps) {
  const { data: allEntries = [] } = useGetPlannerEntries();
  const { isPlacementMode, placeSticker } = useStickerPlacement();

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Build calendar grid
  const firstDay = new Date(currentYear, currentMonth, 1);
  const lastDay = new Date(currentYear, currentMonth + 1, 0);
  const startPad = firstDay.getDay(); // 0=Sun

  const days: Date[] = [];
  for (let i = 0; i < startPad; i++) {
    days.push(new Date(currentYear, currentMonth, -startPad + i + 1));
  }
  for (let d = 1; d <= lastDay.getDate(); d++) {
    days.push(new Date(currentYear, currentMonth, d));
  }
  // Fill to complete last row
  while (days.length % 7 !== 0) {
    days.push(new Date(currentYear, currentMonth + 1, days.length - lastDay.getDate() - startPad + 1));
  }

  // Entry counts per date
  const entryMap = useMemo(() => {
    const map: Record<string, { total: number; completed: number }> = {};
    for (const entry of allEntries) {
      if (entry.notes === '__DELETED__') continue;
      if (!map[entry.date]) map[entry.date] = { total: 0, completed: 0 };
      map[entry.date].total++;
      if (entry.completed) map[entry.date].completed++;
    }
    return map;
  }, [allEntries]);

  const canGoPrev = () => {
    const prev = new Date(currentYear, currentMonth - 1, 1);
    return prev >= new Date(PLANNER_START.getFullYear(), PLANNER_START.getMonth(), 1);
  };

  const canGoNext = () => {
    const next = new Date(currentYear, currentMonth + 1, 1);
    return next <= new Date(PLANNER_END.getFullYear(), PLANNER_END.getMonth(), 1);
  };

  const handlePrev = () => {
    if (!canGoPrev()) return;
    const d = new Date(currentYear, currentMonth - 1, 1);
    onNavigate(d.getFullYear(), d.getMonth());
  };

  const handleNext = () => {
    if (!canGoNext()) return;
    const d = new Date(currentYear, currentMonth + 1, 1);
    onNavigate(d.getFullYear(), d.getMonth());
  };

  const handleDateClick = async (dateStr: string) => {
    if (isPlacementMode) {
      await placeSticker(dateStr);
    } else {
      onDateClick(dateStr);
    }
  };

  return (
    <div className="planner-card p-4">
      {/* Month navigation */}
      <div className="flex items-center justify-between mb-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={handlePrev}
          disabled={!canGoPrev()}
          className="rounded-xl"
        >
          <ChevronLeft className="w-5 h-5" />
        </Button>

        <div className="text-center">
          <h2 className="text-xl font-bold font-quicksand text-foreground">
            {MONTH_NAMES[currentMonth]} {currentYear}
          </h2>
          <p className="text-xs text-muted-foreground">
            Class 10 Study Planner
          </p>
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={handleNext}
          disabled={!canGoNext()}
          className="rounded-xl"
        >
          <ChevronRight className="w-5 h-5" />
        </Button>
      </div>

      {/* Placement mode banner */}
      {isPlacementMode && (
        <div className="mb-3 p-2 bg-primary/10 rounded-xl text-sm text-primary font-semibold text-center animate-fade-in">
          ✨ Click any date to place your sticker!
        </div>
      )}

      {/* Day headers */}
      <div className="grid grid-cols-7 mb-2">
        {DAY_NAMES.map(day => (
          <div key={day} className="text-center text-xs font-bold text-muted-foreground py-1">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-1">
        {days.map((date, i) => {
          const isCurrentMonth = date.getMonth() === currentMonth;
          const dateStr = formatDate(date);
          const isToday = date.getTime() === today.getTime();
          const isInRange = isCurrentMonth && isInPlannerRange(date);
          const counts = entryMap[dateStr] || { total: 0, completed: 0 };

          return (
            <DayCellWithStickers
              key={i}
              date={date}
              dateStr={dateStr}
              isToday={isToday}
              isInRange={isInRange}
              taskCount={counts.total}
              completedCount={counts.completed}
              isPlacementMode={isPlacementMode}
              onDateClick={handleDateClick}
            />
          );
        })}
      </div>
    </div>
  );
}
