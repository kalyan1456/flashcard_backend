import express from 'express';
import sequelize from './db/db';
import flashcardRoutes from './routes/flashcardRoutes';

const app = express();
const PORT = 5000;

app.use(express.json());
app.use('/', flashcardRoutes);

(async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync(); // or { force: true } during dev

    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Unable to start the server:', error);
  }
})();
