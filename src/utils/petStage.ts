import { differenceInMilliseconds } from 'date-fns';
import { Pet } from '../entities/Pet.js';
import { NEGLECT_THRESHOLD_MS } from './config.js';

export function computePetStage(pet: Pet, totalLogs: number) {
  const timeSinceFed = differenceInMilliseconds(
    new Date(),
    pet.lastFedAt
  );

  // Neglect check first
  if (timeSinceFed > NEGLECT_THRESHOLD_MS) {
    return { stage: 'Cooked', stageEmoji: '🍗' };
  }

  // Growth stages
  if (totalLogs === 0) {
    return { stage: 'Egg', stageEmoji: '🥚' };
  }

  if (totalLogs <= 4) {
    return { stage: 'Hatching', stageEmoji: '🐣' };
  }

  if (totalLogs <= 14) {
    return { stage: 'Growing', stageEmoji: '🐥' };
  }

  return { stage: 'Grown', stageEmoji: '🐓' };
}