import mongoose from 'mongoose';

const QuestionSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      required: true,
      unique: true,
      index: true
    },
    videoLessonId: {
      type: String,
      required: [true, 'ID da vídeo-aula é obrigatório'],
      index: true
    },
    userId: {
      type: String,
      required: [true, 'ID do usuário é obrigatório']
    },
    userName: {
      type: String,
      required: [true, 'Nome do usuário é obrigatório']
    },
    text: {
      type: String,
      required: [true, 'Texto da dúvida é obrigatório'],
      trim: true,
      minlength: [10, 'A dúvida deve ter pelo menos 10 caracteres'],
      maxlength: [500, 'A dúvida deve ter no máximo 500 caracteres']
    },
    answer: {
      type: String,
      default: ''
    },
    answeredAt: {
      type: Date,
      default: null
    }
  },
  {
    // createdAt = data de criação
    timestamps: { createdAt: true, updatedAt: false }
  }
);

QuestionSchema.set('toJSON', {
  transform: (doc, ret) => {
    ret.id = ret.id || ret._id.toString();
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

export const Question = mongoose.model('Question', QuestionSchema);
