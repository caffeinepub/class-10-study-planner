import React, { useState, useEffect } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { useGetStickers, useAddSticker } from '../hooks/useQueries';
import { useStickerPlacement } from '../context/StickerPlacementContext';
import { ALL_STICKERS, STICKER_CATEGORIES } from '../lib/stickers';
import { seedStickersIfNeeded } from '../lib/seedStickers';
import { useActor } from '../hooks/useActor';
import { X, Sparkles, Loader2 } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface StickerCollectionPanelProps {
  open: boolean;
  onClose: () => void;
}

export default function StickerCollectionPanel({ open, onClose }: StickerCollectionPanelProps) {
  const { data: stickers = [], isLoading } = useGetStickers();
  const { enterPlacementMode, exitPlacementMode, isPlacementMode, selectedStickerId } = useStickerPlacement();
  const { actor } = useActor();
  const [seeded, setSeeded] = useState(false);
  const [seeding, setSeeding] = useState(false);

  // Seed stickers on first load
  useEffect(() => {
    if (actor && !seeded && !seeding && stickers.length < ALL_STICKERS.length) {
      setSeeding(true);
      seedStickersIfNeeded(actor, stickers).then(() => {
        setSeeded(true);
        setSeeding(false);
      });
    } else if (stickers.length >= ALL_STICKERS.length) {
      setSeeded(true);
    }
  }, [actor, stickers, seeded, seeding]);

  const handleSelectSticker = (stickerId: string) => {
    if (selectedStickerId === stickerId) {
      exitPlacementMode();
    } else {
      enterPlacementMode(stickerId);
      onClose();
    }
  };

  // Use local sticker definitions for display (always available)
  const stickersByCategory = STICKER_CATEGORIES.reduce((acc, cat) => {
    acc[cat] = ALL_STICKERS.filter(s => s.category === cat);
    return acc;
  }, {} as Record<string, typeof ALL_STICKERS>);

  return (
    <Sheet open={open} onOpenChange={(o) => !o && onClose()}>
      <SheetContent side="right" className="w-full sm:max-w-md p-0 flex flex-col">
        <SheetHeader className="p-4 pb-0">
          <div className="flex items-center justify-between">
            <SheetTitle className="font-quicksand flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              Sticker Collection
            </SheetTitle>
            <Button variant="ghost" size="icon" onClick={onClose} className="rounded-xl">
              <X className="w-4 h-4" />
            </Button>
          </div>
          {isPlacementMode && (
            <div className="mt-2 p-2 bg-primary/10 rounded-xl text-sm text-primary font-semibold flex items-center justify-between">
              <span>✨ Click a date to place sticker!</span>
              <Button variant="ghost" size="sm" onClick={exitPlacementMode} className="h-6 text-xs">
                Cancel
              </Button>
            </div>
          )}
          {seeding && (
            <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
              <Loader2 className="w-3 h-3 animate-spin" />
              Loading sticker collection...
            </div>
          )}
        </SheetHeader>

        <Tabs defaultValue={STICKER_CATEGORIES[0]} className="flex-1 flex flex-col overflow-hidden mt-3">
          <div className="px-4">
            <ScrollArea className="w-full" type="scroll">
              <TabsList className="flex w-max gap-1 bg-muted/50 p-1 rounded-xl h-auto">
                {STICKER_CATEGORIES.map(cat => (
                  <TabsTrigger
                    key={cat}
                    value={cat}
                    className="rounded-lg text-xs px-3 py-1.5 whitespace-nowrap"
                  >
                    {cat}
                  </TabsTrigger>
                ))}
              </TabsList>
            </ScrollArea>
          </div>

          <div className="flex-1 overflow-hidden mt-3">
            {STICKER_CATEGORIES.map(cat => (
              <TabsContent key={cat} value={cat} className="h-full m-0">
                <ScrollArea className="h-full px-4 pb-4">
                  <div className="grid grid-cols-5 gap-2">
                    {stickersByCategory[cat]?.map(sticker => (
                      <TooltipProvider key={sticker.id}>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <button
                              onClick={() => handleSelectSticker(sticker.id)}
                              className={`
                                aspect-square rounded-xl flex flex-col items-center justify-center gap-0.5
                                text-2xl transition-all duration-150 border-2
                                ${selectedStickerId === sticker.id
                                  ? 'border-primary bg-primary/15 scale-110 shadow-glow'
                                  : 'border-transparent bg-muted/40 hover:bg-muted hover:scale-105'
                                }
                              `}
                            >
                              <span>{sticker.emoji}</span>
                            </button>
                          </TooltipTrigger>
                          <TooltipContent side="bottom" className="text-xs">
                            {sticker.name}
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    ))}
                  </div>
                </ScrollArea>
              </TabsContent>
            ))}
          </div>
        </Tabs>
      </SheetContent>
    </Sheet>
  );
}
