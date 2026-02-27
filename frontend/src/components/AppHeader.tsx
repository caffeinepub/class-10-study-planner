import React from 'react';
import { Button } from '@/components/ui/button';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useCustomization } from '../context/CustomizationContext';
import { useQueryClient } from '@tanstack/react-query';
import { Settings, Sparkles, LogOut, User } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useGetCallerUserProfile } from '../hooks/useQueries';

interface AppHeaderProps {
  onOpenStickers: () => void;
  onOpenCustomization: () => void;
}

export default function AppHeader({ onOpenStickers, onOpenCustomization }: AppHeaderProps) {
  const { clear } = useInternetIdentity();
  const { settings } = useCustomization();
  const queryClient = useQueryClient();
  const { data: profile } = useGetCallerUserProfile();

  const handleLogout = async () => {
    await clear();
    queryClient.clear();
  };

  return (
    <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border/40">
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
        {/* Logo / Title */}
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-xl">📚</span>
          <div className="min-w-0">
            <h1 className="font-bold font-quicksand text-foreground text-sm sm:text-base truncate leading-tight">
              {settings.plannerName}
            </h1>
            <p className="text-xs text-muted-foreground hidden sm:block">Mar 2026 – Feb 2027</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <Button
            variant="outline"
            size="sm"
            onClick={onOpenStickers}
            className="rounded-xl font-semibold gap-1.5 hidden sm:flex"
          >
            <Sparkles className="w-4 h-4" />
            Stickers
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={onOpenStickers}
            className="rounded-xl sm:hidden"
          >
            <Sparkles className="w-4 h-4" />
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={onOpenCustomization}
            className="rounded-xl font-semibold gap-1.5 hidden sm:flex"
          >
            <Settings className="w-4 h-4" />
            Customize
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={onOpenCustomization}
            className="rounded-xl sm:hidden"
          >
            <Settings className="w-4 h-4" />
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-xl">
                <User className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="rounded-xl">
              {profile && (
                <>
                  <div className="px-3 py-2 text-sm font-semibold">{profile.name}</div>
                  <DropdownMenuSeparator />
                </>
              )}
              <DropdownMenuItem onClick={handleLogout} className="text-destructive gap-2">
                <LogOut className="w-4 h-4" />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
