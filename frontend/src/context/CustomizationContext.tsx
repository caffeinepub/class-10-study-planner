import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from '../hooks/useActor';
import type { CustomizationSettings } from '../backend';

interface CustomizationContextValue {
  settings: CustomizationSettings;
  isLoading: boolean;
  updateSettings: (settings: CustomizationSettings) => Promise<void>;
  isUpdating: boolean;
}

const DEFAULT_SETTINGS: CustomizationSettings = {
  plannerName: 'My Study Planner',
  backgroundTheme: 'pastel',
  colorScheme: 'vibrant',
  fontStyle: 'playful',
};

const CustomizationContext = createContext<CustomizationContextValue>({
  settings: DEFAULT_SETTINGS,
  isLoading: false,
  updateSettings: async () => {},
  isUpdating: false,
});

export function CustomizationProvider({ children }: { children: React.ReactNode }) {
  const { actor, isFetching: actorFetching } = useActor();
  const queryClient = useQueryClient();
  const [localSettings, setLocalSettings] = useState<CustomizationSettings>(DEFAULT_SETTINGS);

  const { data, isLoading } = useQuery<CustomizationSettings | null>({
    queryKey: ['customizationSettings'],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCustomizationSettings();
    },
    enabled: !!actor && !actorFetching,
  });

  useEffect(() => {
    if (data) {
      setLocalSettings(data);
    }
  }, [data]);

  // Apply theme classes to document root
  useEffect(() => {
    const root = document.documentElement;
    // Remove old theme classes
    root.classList.remove(
      'theme-warm', 'theme-cool', 'theme-vibrant', 'theme-neutral',
      'bg-theme-floral', 'bg-theme-minimal', 'bg-theme-galaxy', 'bg-theme-pastel', 'bg-theme-watercolor',
      'font-playful', 'font-elegant', 'font-modern'
    );
    // Apply new ones
    root.classList.add(`theme-${localSettings.colorScheme}`);
    root.classList.add(`bg-theme-${localSettings.backgroundTheme}`);
    root.classList.add(`font-${localSettings.fontStyle}`);
  }, [localSettings]);

  const mutation = useMutation({
    mutationFn: async (s: CustomizationSettings) => {
      if (!actor) throw new Error('Actor not available');
      await actor.updateCustomizationSettings(s.plannerName, s.backgroundTheme, s.colorScheme, s.fontStyle);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['customizationSettings'] });
    },
  });

  const updateSettings = useCallback(async (s: CustomizationSettings) => {
    setLocalSettings(s);
    await mutation.mutateAsync(s);
  }, [mutation]);

  return (
    <CustomizationContext.Provider value={{
      settings: localSettings,
      isLoading: isLoading || actorFetching,
      updateSettings,
      isUpdating: mutation.isPending,
    }}>
      {children}
    </CustomizationContext.Provider>
  );
}

export function useCustomization() {
  return useContext(CustomizationContext);
}
