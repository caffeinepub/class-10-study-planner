import React, { createContext, useContext, useState, useCallback } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from '../hooks/useActor';

interface StickerPlacementContextValue {
  selectedStickerId: string | null;
  isPlacementMode: boolean;
  enterPlacementMode: (stickerId: string) => void;
  exitPlacementMode: () => void;
  placeSticker: (date: string) => Promise<void>;
  isPlacing: boolean;
}

const StickerPlacementContext = createContext<StickerPlacementContextValue>({
  selectedStickerId: null,
  isPlacementMode: false,
  enterPlacementMode: () => {},
  exitPlacementMode: () => {},
  placeSticker: async () => {},
  isPlacing: false,
});

export function StickerPlacementProvider({ children }: { children: React.ReactNode }) {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  const [selectedStickerId, setSelectedStickerId] = useState<string | null>(null);

  const mutation = useMutation({
    mutationFn: async ({ date, stickerId }: { date: string; stickerId: string }) => {
      if (!actor) throw new Error('Actor not available');
      await actor.placeSticker(date, stickerId, [BigInt(0), BigInt(0)]);
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['stickerPlacements', variables.date] });
      queryClient.invalidateQueries({ queryKey: ['allStickerPlacements'] });
    },
  });

  const enterPlacementMode = useCallback((stickerId: string) => {
    setSelectedStickerId(stickerId);
  }, []);

  const exitPlacementMode = useCallback(() => {
    setSelectedStickerId(null);
  }, []);

  const placeSticker = useCallback(async (date: string) => {
    if (!selectedStickerId) return;
    await mutation.mutateAsync({ date, stickerId: selectedStickerId });
    setSelectedStickerId(null);
  }, [selectedStickerId, mutation]);

  return (
    <StickerPlacementContext.Provider value={{
      selectedStickerId,
      isPlacementMode: !!selectedStickerId,
      enterPlacementMode,
      exitPlacementMode,
      placeSticker,
      isPlacing: mutation.isPending,
    }}>
      {children}
    </StickerPlacementContext.Provider>
  );
}

export function useStickerPlacement() {
  return useContext(StickerPlacementContext);
}
