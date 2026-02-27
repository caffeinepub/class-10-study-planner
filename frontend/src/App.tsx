import React, { useState } from 'react';
import { useInternetIdentity } from './hooks/useInternetIdentity';
import { CustomizationProvider } from './context/CustomizationContext';
import { StickerPlacementProvider } from './context/StickerPlacementContext';
import { useGetCallerUserProfile } from './hooks/useQueries';
import { useCustomization } from './context/CustomizationContext';
import LoginScreen from './components/LoginScreen';
import ProfileSetupModal from './components/ProfileSetupModal';
import AppHeader from './components/AppHeader';
import MonthlyCalendar from './components/MonthlyCalendar';
import DailyDetailView from './components/DailyDetailView';
import StickerCollectionPanel from './components/StickerCollectionPanel';
import CustomizationPanel from './components/CustomizationPanel';
import PlannerStats from './components/PlannerStats';
import { PLANNER_START } from './lib/stickers';
import { Toaster } from '@/components/ui/sonner';
import { Heart } from 'lucide-react';

function PlannerApp() {
  const { settings } = useCustomization();
  const [currentYear, setCurrentYear] = useState(PLANNER_START.getFullYear());
  const [currentMonth, setCurrentMonth] = useState(PLANNER_START.getMonth());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [showStickers, setShowStickers] = useState(false);
  const [showCustomization, setShowCustomization] = useState(false);

  const handleNavigate = (year: number, month: number) => {
    setCurrentYear(year);
    setCurrentMonth(month);
  };

  const handleDateClick = (date: string) => {
    setSelectedDate(date);
  };

  const appId = encodeURIComponent(window.location.hostname || 'class10-study-planner');

  return (
    <div className="min-h-screen flex flex-col">
      <AppHeader
        onOpenStickers={() => setShowStickers(true)}
        onOpenCustomization={() => setShowCustomization(true)}
      />

      <main className="flex-1 max-w-4xl mx-auto w-full px-3 sm:px-4 py-4 space-y-4">
        {/* Cover Banner */}
        <div className="rounded-2xl overflow-hidden shadow-soft">
          <img
            src="/assets/generated/planner-cover.dim_1200x400.png"
            alt="10th Grade Study Planner 2026-2027 Cover"
            className="w-full object-cover max-h-32 sm:max-h-48"
          />
        </div>

        {/* Stats */}
        <PlannerStats />

        {/* Calendar */}
        <MonthlyCalendar
          currentYear={currentYear}
          currentMonth={currentMonth}
          onNavigate={handleNavigate}
          onDateClick={handleDateClick}
        />
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 py-4 px-4 text-center text-xs text-muted-foreground">
        <p className="flex items-center justify-center gap-1">
          © {new Date().getFullYear()} Class 10 Study Planner · Built with{' '}
          <Heart className="w-3 h-3 text-primary fill-primary inline" />{' '}
          using{' '}
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline font-semibold"
          >
            caffeine.ai
          </a>
        </p>
      </footer>

      {/* Modals & Panels */}
      <DailyDetailView
        date={selectedDate}
        onClose={() => setSelectedDate(null)}
      />
      <StickerCollectionPanel
        open={showStickers}
        onClose={() => setShowStickers(false)}
      />
      <CustomizationPanel
        open={showCustomization}
        onClose={() => setShowCustomization(false)}
      />

      <Toaster richColors position="top-right" />
    </div>
  );
}

function AuthGuard() {
  const { identity, isInitializing } = useInternetIdentity();
  const isAuthenticated = !!identity;

  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();

  if (isInitializing) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-3">
          <div className="text-4xl animate-float">📚</div>
          <p className="text-muted-foreground font-semibold">Loading your planner...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <LoginScreen />;
  }

  const showProfileSetup = isAuthenticated && !profileLoading && isFetched && userProfile === null;

  return (
    <>
      <ProfileSetupModal open={showProfileSetup} />
      {!showProfileSetup && <PlannerApp />}
    </>
  );
}

export default function App() {
  return (
    <CustomizationProvider>
      <StickerPlacementProvider>
        <AuthGuard />
      </StickerPlacementProvider>
    </CustomizationProvider>
  );
}
