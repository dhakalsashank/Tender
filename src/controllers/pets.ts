import { Request, Response } from 'express';
import { pets, petIdCounter } from '../models/pets.js';
import { CreatePetSchema, UpdatePetSchema } from '../validators/pets.js';
import { Pet } from '../entities/Pet.js';
import { computePetStage } from '../utils/petStage.js';

// Helper
function attachStage(pet: Pet) {
  const { stage, stageEmoji } = computePetStage(pet, 0); 
  return { ...pet, stage, stageEmoji };
}

// POST /pets
export function createPet(req: Request, res: Response) {
  const parsed = CreatePetSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json(parsed.error);
  }

  const newPet: Pet = {
    id: petIdCounter.value++,
    name: parsed.data.name,
    species: parsed.data.species,
    happiness: 50,
    hunger: 50,
    energy: 50,
    lastFedAt: new Date(),
  };

  pets.push(newPet);

  return res.status(201).json(attachStage(newPet));
}

// GET /pets
export function getAllPets(req: Request, res: Response) {
  let filtered = [...pets];

  const { species, minHappiness } = req.query;

  if (species) {
    filtered = filtered.filter(p => p.species === species);
  }

  if (minHappiness) {
    const min = Number(minHappiness);
    filtered = filtered.filter(p => p.happiness >= min);
  }

  const result = filtered.map(attachStage);

  return res.status(200).json(result);
}

// GET /pets/:petId
export function getPetById(req: Request, res: Response) {
  const petId = Number(req.params.petId);

  const pet = pets.find(p => p.id === petId);

  if (!pet) {
    return res.status(404).json({ message: 'Pet not found' });
  }

  return res.status(200).json(attachStage(pet));
}

// PUT /pets/:petId
export function updatePet(req: Request, res: Response) {
  const petId = Number(req.params.petId);

  const pet = pets.find(p => p.id === petId);

  if (!pet) {
    return res.status(404).json({ message: 'Pet not found' });
  }

  const parsed = UpdatePetSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json(parsed.error);
  }

  pet.name = parsed.data.name;

  return res.status(200).json(attachStage(pet));
}

// DELETE /pets/:petId
export function deletePet(req: Request, res: Response) {
  const petId = Number(req.params.petId);

  const index = pets.findIndex(p => p.id === petId);

  if (index === -1) {
    return res.status(404).json({ message: 'Pet not found' });
  }

  pets.splice(index, 1);

  return res.status(204).send();
}