import { Router } from 'express';
import { addFlashcard, getMixedFlashcards } from '../controllers/flashcardController';

const flashcardRoutes = Router();

// POST: Add flashcard with subject inference
flashcardRoutes.post('/flashcard', addFlashcard);

// GET: Get mixed-subject flashcards for a student
flashcardRoutes.get('/get-subject', getMixedFlashcards);

export default flashcardRoutes;