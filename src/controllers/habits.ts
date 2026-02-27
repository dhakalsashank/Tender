import { Request, Response } from 'express';
import { habits, habitIdCounter } from '../models/habits.js';
import { pets } from '../models/pets.js';
import { CreateHabitSchema } from '../validators/habits.js';
import { Habit } from '../entities/Habit.js';

// POST /pets/:petId/habits
export function createHabit(req: Request, res: Response) {
  const petId = Number(req.params.petId);

  const pet = pets.find(p => p.id === petId);

  if (!pet) {
    return res.status(404).json({ message: 'Pet not found' });
  }

  const parsed = CreateHabitSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json(parsed.error);
  }

  const newHabit: Habit = {
    id: habitIdCounter.value++,
    petId,
    name: parsed.data.name,
    category: parsed.data.category,
    targetFrequency: parsed.data.targetFrequency,
    statBoost: parsed.data.statBoost,
  };

  habits.push(newHabit);

  return res.status(201).json(newHabit);
}

// GET /pets/:petId/habits
export function getHabitsForPet(req: Request, res: Response) {
  const petId = Number(req.params.petId);

  const pet = pets.find(p => p.id === petId);

  if (!pet) {
    return res.status(404).json({ message: 'Pet not found' });
  }

  const { category } = req.query;

  let filtered = habits.filter(h => h.petId === petId);

  if (category) {
    filtered = filtered.filter(h => h.category === category);
  }

  return res.status(200).json(filtered);
}