import React, { useState } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useCustomization } from '../context/CustomizationContext';
import { X, Settings, Loader2, Check } from 'lucide-react';
import type { CustomizationSettings } from '../backend';

interface CustomizationPanelProps {
  open: boolean;
  onClose: () => void;
}

const BG_THEMES = [
  { id: 'floral', label: 'Floral', emoji: '🌸', desc: 'Soft floral gradients' },
  { id: 'minimal', label: 'Minimal', emoji: '⬜', desc: 'Clean & simple' },
  { id: 'galaxy', label: 'Galaxy', emoji: '🌌', desc: 'Deep space vibes' },
  { id: 'pastel', label: 'Pastel', emoji: '🎨', desc: 'Soft pastel blend' },
  { id: 'watercolor', label: 'Watercolor', emoji: '🖌️', desc: 'Artistic watercolor' },
];

const COLOR_SCHEMES = [
  { id: 'warm', label: 'Warm', colors: ['#FF6B6B', '#FFA07A', '#FFD700'] },
  { id: 'cool', label: 'Cool', colors: ['#6B9FFF', '#87CEEB', '#B0E0E6'] },
  { id: 'vibrant', label: 'Vibrant', colors: ['#FF69B4', '#9B59B6', '#3498DB'] },
  { id: 'neutral', label: 'Neutral', colors: ['#8B7355', '#A9A9A9', '#D2B48C'] },
];

const FONT_STYLES = [
  { id: 'playful', label: 'Playful', preview: 'Quicksand', desc: 'Fun & friendly' },
  { id: 'elegant', label: 'Elegant', preview: 'Playfair Display', desc: 'Classic & refined' },
  { id: 'modern', label: 'Modern', preview: 'Nunito', desc: 'Clean & contemporary' },
];

export default function CustomizationPanel({ open, onClose }: CustomizationPanelProps) {
  const { settings, updateSettings, isUpdating } = useCustomization();
  const [local, setLocal] = useState<CustomizationSettings>(settings);
  const [saved, setSaved] = useState(false);

  // Sync local state when settings change
  React.useEffect(() => {
    setLocal(settings);
  }, [settings]);

  const handleSave = async () => {
    await updateSettings(local);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const update = (key: keyof CustomizationSettings, value: string) => {
    setLocal(prev => ({ ...prev, [key]: value }));
  };

  return (
    <Sheet open={open} onOpenChange={(o) => !o && onClose()}>
      <SheetContent side="right" className="w-full sm:max-w-md p-0 flex flex-col">
        <SheetHeader className="p-4 pb-3 border-b border-border/40">
          <div className="flex items-center justify-between">
            <SheetTitle className="font-quicksand flex items-center gap-2">
              <Settings className="w-5 h-5 text-primary" />
              Customize Planner
            </SheetTitle>
            <Button variant="ghost" size="icon" onClick={onClose} className="rounded-xl">
              <X className="w-4 h-4" />
            </Button>
          </div>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {/* Planner Name */}
          <div className="space-y-2">
            <Label className="font-bold text-sm">Planner Name</Label>
            <Input
              value={local.plannerName}
              onChange={(e) => update('plannerName', e.target.value)}
              placeholder="My Study Planner"
              className="rounded-xl"
            />
          </div>

          {/* Background Theme */}
          <div className="space-y-3">
            <Label className="font-bold text-sm">Background Theme</Label>
            <div className="grid grid-cols-1 gap-2">
              {BG_THEMES.map(theme => (
                <button
                  key={theme.id}
                  onClick={() => update('backgroundTheme', theme.id)}
                  className={`
                    flex items-center gap-3 p-3 rounded-xl border-2 text-left transition-all
                    ${local.backgroundTheme === theme.id
                      ? 'border-primary bg-primary/10'
                      : 'border-border/40 hover:border-border'
                    }
                  `}
                >
                  <span className="text-2xl">{theme.emoji}</span>
                  <div className="flex-1">
                    <div className="font-semibold text-sm">{theme.label}</div>
                    <div className="text-xs text-muted-foreground">{theme.desc}</div>
                  </div>
                  {local.backgroundTheme === theme.id && (
                    <Check className="w-4 h-4 text-primary" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Color Scheme */}
          <div className="space-y-3">
            <Label className="font-bold text-sm">Color Scheme</Label>
            <div className="grid grid-cols-2 gap-2">
              {COLOR_SCHEMES.map(scheme => (
                <button
                  key={scheme.id}
                  onClick={() => update('colorScheme', scheme.id)}
                  className={`
                    p-3 rounded-xl border-2 text-left transition-all
                    ${local.colorScheme === scheme.id
                      ? 'border-primary bg-primary/10'
                      : 'border-border/40 hover:border-border'
                    }
                  `}
                >
                  <div className="flex gap-1 mb-2">
                    {scheme.colors.map(c => (
                      <div key={c} className="w-5 h-5 rounded-full" style={{ backgroundColor: c }} />
                    ))}
                  </div>
                  <div className="font-semibold text-sm">{scheme.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Font Style */}
          <div className="space-y-3">
            <Label className="font-bold text-sm">Font Style</Label>
            <div className="space-y-2">
              {FONT_STYLES.map(font => (
                <button
                  key={font.id}
                  onClick={() => update('fontStyle', font.id)}
                  className={`
                    w-full flex items-center gap-3 p-3 rounded-xl border-2 text-left transition-all
                    ${local.fontStyle === font.id
                      ? 'border-primary bg-primary/10'
                      : 'border-border/40 hover:border-border'
                    }
                  `}
                >
                  <div className="flex-1">
                    <div
                      className="font-semibold text-base"
                      style={{ fontFamily: font.preview }}
                    >
                      {font.label}
                    </div>
                    <div className="text-xs text-muted-foreground">{font.desc}</div>
                  </div>
                  {local.fontStyle === font.id && (
                    <Check className="w-4 h-4 text-primary" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-border/40">
          <Button
            onClick={handleSave}
            className="w-full rounded-xl font-bold"
            disabled={isUpdating}
          >
            {isUpdating ? (
              <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Saving...</>
            ) : saved ? (
              <><Check className="w-4 h-4 mr-2" /> Saved!</>
            ) : (
              'Save Customization ✨'
            )}
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
