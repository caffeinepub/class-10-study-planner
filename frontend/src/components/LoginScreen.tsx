import React from 'react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { Button } from '@/components/ui/button';
import { Loader2, BookOpen, Star, Sparkles } from 'lucide-react';

export default function LoginScreen() {
  const { login, loginStatus } = useInternetIdentity();
  const isLoggingIn = loginStatus === 'logging-in';

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background bg-theme-pastel p-4">
      <div className="w-full max-w-md">
        {/* Cover image */}
        <div className="rounded-3xl overflow-hidden shadow-soft mb-8">
          <img
            src="/assets/generated/planner-cover.dim_1200x400.png"
            alt="10th Grade Study Planner 2026-2027 Cover"
            className="w-full object-cover"
          />
        </div>

        <div className="planner-card p-8 text-center space-y-6">
          <div className="flex justify-center gap-2 text-2xl">
            <span className="animate-float" style={{ animationDelay: '0s' }}>📚</span>
            <span className="animate-float" style={{ animationDelay: '0.5s' }}>✏️</span>
            <span className="animate-float" style={{ animationDelay: '1s' }}>⭐</span>
          </div>

          <div>
            <h1 className="text-3xl font-bold font-quicksand text-foreground mb-2">
              Class 10 Study Planner
            </h1>
            <p className="text-muted-foreground font-nunito">
              March 2026 – February 2027
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Your personal academic journey tracker
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center">
            {[
              { icon: '📅', label: '12 Months' },
              { icon: '🎯', label: 'Track Goals' },
              { icon: '🌟', label: 'Stickers' },
            ].map(item => (
              <div key={item.label} className="bg-muted/50 rounded-xl p-3">
                <div className="text-xl mb-1">{item.icon}</div>
                <div className="text-xs font-semibold text-muted-foreground">{item.label}</div>
              </div>
            ))}
          </div>

          <Button
            onClick={login}
            disabled={isLoggingIn}
            className="w-full rounded-xl font-bold text-base py-6"
            size="lg"
          >
            {isLoggingIn ? (
              <><Loader2 className="w-5 h-5 mr-2 animate-spin" /> Logging in...</>
            ) : (
              <>
                <BookOpen className="w-5 h-5 mr-2" />
                Login to Start Planning
              </>
            )}
          </Button>

          <p className="text-xs text-muted-foreground">
            Secure login powered by Internet Identity
          </p>
        </div>
      </div>
    </div>
  );
}
