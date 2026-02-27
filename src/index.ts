import express from 'express';
import {
  createPet,
  getAllPets,
  getPetById,
  updatePet,
  deletePet
} from './controllers/pets.js';

import { createHabit, getHabitsForPet } from './controllers/habits.js';
import { createLog } from './controllers/logs.js';

const app = express();

app.use(express.json());

// Pet routes
app.post('/pets', createPet);
app.get('/pets', getAllPets);
app.get('/pets/:petId', getPetById);
app.put('/pets/:petId', updatePet);
app.delete('/pets/:petId', deletePet);

// Habit routes
app.post('/pets/:petId/habits', createHabit);
app.get('/pets/:petId/habits', getHabitsForPet);

// Log route
app.post('/pets/:petId/habits/:habitId/logs', createLog);

app.listen(3000, () => {
  console.log('Server running on port 3000');
});