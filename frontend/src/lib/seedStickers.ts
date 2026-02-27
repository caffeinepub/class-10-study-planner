import { ALL_STICKERS } from './stickers';
import type { backendInterface } from '../backend';

export async function seedStickersIfNeeded(actor: backendInterface, existingStickers: { id: string }[]) {
  const existingIds = new Set(existingStickers.map(s => s.id));
  const toAdd = ALL_STICKERS.filter(s => !existingIds.has(s.id));

  // Add in batches to avoid overwhelming the backend
  for (const sticker of toAdd) {
    try {
      await actor.addSticker(sticker.id, sticker.name, sticker.emoji, null, sticker.category);
    } catch {
      // Ignore errors for individual stickers
    }
  }
}
