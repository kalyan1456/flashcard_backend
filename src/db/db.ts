import { Sequelize } from 'sequelize';
import { Flashcard } from '../models/flashcardModel';

const sequelize = new Sequelize('FlashCard', 'postgres', '8522933447_k', {
  host: 'localhost',
  port: 5432,
  dialect: 'postgres',
  logging: false,
});

// Initialize models
Flashcard.initModel(sequelize);

export default sequelize;
