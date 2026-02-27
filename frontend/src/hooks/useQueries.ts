import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { PlannerEntry, UserProfile, Sticker, StickerPlacement } from '../backend';

// ── User Profile ──────────────────────────────────────────────

export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      await actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}

// ── Planner Entries ───────────────────────────────────────────

export function useGetPlannerEntries() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<PlannerEntry[]>({
    queryKey: ['plannerEntries'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getPlannerEntries();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useCreatePlannerEntry() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ date, subject, title, notes }: { date: string; subject: string; title: string; notes: string }) => {
      if (!actor) throw new Error('Actor not available');
      await actor.createPlannerEntry(date, subject, title, notes);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['plannerEntries'] });
    },
  });
}

export function useUpdatePlannerEntry() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ date, title, subject, notes, completed }: { date: string; title: string; subject: string; notes: string; completed: boolean }) => {
      if (!actor) throw new Error('Actor not available');
      await actor.updatePlannerEntry(date, title, subject, notes, completed);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['plannerEntries'] });
    },
  });
}

export function useDeletePlannerEntry() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ date, title, subject, notes }: { date: string; title: string; subject: string; notes: string }) => {
      if (!actor) throw new Error('Actor not available');
      // Backend doesn't have a delete, so we mark it with a special flag via update
      // We'll use a workaround: update with a special marker in notes
      await actor.updatePlannerEntry(date, title, subject, '__DELETED__', false);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['plannerEntries'] });
    },
  });
}

// ── Stickers ──────────────────────────────────────────────────

export function useGetStickers() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Sticker[]>({
    queryKey: ['stickers'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getStickers();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useAddSticker() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, name, emoji, category }: { id: string; name: string; emoji: string | null; category: string }) => {
      if (!actor) throw new Error('Actor not available');
      await actor.addSticker(id, name, emoji, null, category);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['stickers'] });
    },
  });
}

// ── Sticker Placements ────────────────────────────────────────

export function useGetStickerPlacements(date: string) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<StickerPlacement[]>({
    queryKey: ['stickerPlacements', date],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getStickerPlacements(date);
    },
    enabled: !!actor && !actorFetching && !!date,
  });
}
