import { Request, Response } from 'express';
import { pets } from '../models/pets.js';
import { habits } from '../models/habits.js';
import { logs, logIdCounter } from '../models/logs.js';
import { CreateLogSchema } from '../validators/logs.js';
import { Log } from '../entities/Log.js';

// POST /pets/:petId/habits/:habitId/logs
export function createLog(req: Request, res: Response) {
  const petId = Number(req.params.petId);
  const habitId = Number(req.params.habitId);

  // Check pet exists
  const pet = pets.find(p => p.id === petId);
  if (!pet) {
    return res.status(404).json({ message: 'Pet not found' });
  }

  // Check habit exists and belongs to pet
  const habit = habits.find(h => h.id === habitId && h.petId === petId);
  if (!habit) {
    return res.status(404).json({ message: 'Habit not found for this pet' });
  }

  // Validate request body
  const parsed = CreateLogSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json(parsed.error);
  }

  const newLog: Log = {
    id: logIdCounter.value++,
    petId,
    habitId,
    note: parsed.data.note,
    createdAt: new Date()
  };

  logs.push(newLog);

  // Update pet stats based on habit statBoost
  if (habit.statBoost === 'happiness') {
    pet.happiness += 5;
  } else if (habit.statBoost === 'energy') {
    pet.energy += 5;
  } else if (habit.statBoost === 'hunger') {
    pet.hunger -= 5;
  }

  return res.status(201).json(newLog);
}