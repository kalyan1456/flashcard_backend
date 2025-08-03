import { DataTypes, Model, Optional, Sequelize } from 'sequelize';

interface FlashcardAttributes {
  id: string;
  student_id: string;
  question: string;
  answer: string;
  subject: string;
  deletedAt?: Date | null;
}

export interface FlashcardCreationAttributes extends Optional<FlashcardAttributes, 'id'> {}

export class Flashcard
  extends Model<FlashcardAttributes, FlashcardCreationAttributes>
  implements FlashcardAttributes
{
  public id!: string;
  public student_id!: string;
  public question!: string;
  public answer!: string;
  public subject!: string;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
  public readonly deletedAt!: Date | null;

  static async createFlashcard(body: FlashcardCreationAttributes): Promise<Flashcard> {
    return await Flashcard.create(body);
  }

  static initModel(sequelize: Sequelize): void {
    Flashcard.init(
      {
        id: {
          type: DataTypes.STRING,
          defaultValue: () => 'flash_' + Math.random().toString(36).substr(2, 9),
          primaryKey: true,
        },
        student_id: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        question: {
          type: DataTypes.TEXT,
          allowNull: false,
        },
        answer: {
          type: DataTypes.TEXT,
          allowNull: false,
        },
        subject: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        deletedAt: {
          type: DataTypes.DATE,
          allowNull: true,
        },
      },
      {
        sequelize,
        modelName: 'Flashcard',
        tableName: 'flashcards',
        paranoid: true,
        timestamps: true,
      }
    );
  }
}
