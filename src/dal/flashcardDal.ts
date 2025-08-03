import { Flashcard } from '../models/flashcardModel';

export async function createFlashcard(data: {
  student_id: string;
  question: string;
  answer: string;
  subject: string;
}) {
  return await Flashcard.create(data);
}

export async function getFlashcardsByStudent(student_id: string) {
  return await Flashcard.findAll({
    where: { student_id },
    attributes: ['question', 'answer', 'subject'],
    order: [['createdAt', 'DESC']],
    paranoid: true // default, but added for clarity
  });
}