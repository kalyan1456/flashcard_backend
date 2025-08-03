import { Request, Response } from 'express';
import { createFlashcard, getFlashcardsByStudent } from '../dal/flashcardDal';

// Enhanced subject detection function
function inferSubject(text: string): string {
  const subjectKeywords: Record<string, string[]> = {
    Biology: ['photosynthesis', 'respiration', 'cell', 'mitosis', 'ecosystem', 'bacteria', 'dna', 'enzyme'],
    Chemistry: ['atom', 'molecule', 'reaction', 'compound', 'acid', 'base', 'equation', 'catalyst'],
    Physics: ['newton', 'gravity', 'force', 'acceleration', 'velocity', 'energy', 'momentum', 'mass'],
    Math: ['algebra', 'derivative', 'integration', 'calculus', 'matrix', 'geometry', 'probability', 'equation'],
    History: ['ww2', 'independence', 'revolution', 'empire', 'war', 'constitution', 'treaty', 'kingdom'],
    Geography: ['continent', 'ocean', 'climate', 'latitude', 'longitude', 'earthquake', 'volcano', 'desert'],
    ComputerScience: ['algorithm', 'binary', 'programming', 'variable', 'loop', 'data', 'function', 'array'],
    Literature: ['poem', 'novel', 'metaphor', 'drama', 'prose', 'shakespeare', 'plot', 'character'],
    Economics: ['inflation', 'demand', 'supply', 'market', 'capital', 'investment', 'gdp', 'tax'],
    Civics: ['democracy', 'parliament', 'law', 'rights', 'election', 'government'],
    General: []
  };

  const words = text.toLowerCase().split(/\W+/);
  const subjectScores: Record<string, number> = {};

  for (const [subject, keywords] of Object.entries(subjectKeywords)) {
    subjectScores[subject] = 0;
    for (const word of words) {
      if (keywords.includes(word)) {
        subjectScores[subject]++;
      }
    }
  }

  const sortedSubjects = Object.entries(subjectScores).sort((a, b) => b[1] - a[1]);
  return sortedSubjects[0][1] > 0 ? sortedSubjects[0][0] : 'General';
}

// POST /flashcard
export async function addFlashcard(req: Request, res: Response) {
  try {
    const { student_id, question, answer } = req.body;
    const subject = inferSubject(`${question} ${answer}`);
    const flashcard = await createFlashcard({ student_id, question, answer, subject });

    res.status(201).json({ message: 'Flashcard added successfully', subject });
  } catch (error) {
    res.status(500).json({ error: 'Failed to add flashcard' });
  }
}

// GET /get-subject?student_id=stu001&limit=5
export async function getMixedFlashcards(req: Request, res: Response) {
  try {
    const student_id = req.query.student_id as string;
    let limit = parseInt(req.query.limit as string) || 5;

    if (!student_id) {
      return res.status(400).json({ error: 'Missing required query parameter: student_id' });
    }

    const allFlashcards = await getFlashcardsByStudent(student_id);
    const subjectMap: Record<string, typeof allFlashcards> = {};

    // Group flashcards by subject
    for (const card of allFlashcards) {
      if (!subjectMap[card.subject]) {
        subjectMap[card.subject] = [];
      }
      subjectMap[card.subject].push(card);
    }

    // Pick one random flashcard per subject
    const mixed: typeof allFlashcards = [];
    for (const cards of Object.values(subjectMap)) {
      const random = cards[Math.floor(Math.random() * cards.length)];
      mixed.push(random);
    }

    // Shuffle and limit
    for (let i = mixed.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [mixed[i], mixed[j]] = [mixed[j], mixed[i]];
    }

    res.json(mixed.slice(0, limit));
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch flashcards' });
  }
}
