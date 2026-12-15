import { Question } from '../models/Question.js';
import { VideoLesson } from '../models/VideoLesson.js';
import { findByIdOrCustomId, generateId } from '../utils/helpers.js';

// GET /api/videoLessons/:id/questions — aberta a todos
export const getLessonQuestions = async (req, res, next) => {
  try {
    const lesson = await findByIdOrCustomId(VideoLesson, req.params.id);
    if (!lesson) {
      return res.status(404).json({ error: 'Vídeo-aula não encontrada' });
    }

    const questions = await Question.find({ videoLessonId: lesson.id }).sort({ createdAt: -1 }).exec();
    res.status(200).json(questions.map((q) => q.toJSON()));
  } catch (error) {
    next(error);
  }
};

// POST /api/videoLessons/:id/questions — só usuário logado (corpo validado com Zod na rota)
export const createLessonQuestion = async (req, res, next) => {
  try {
    const lesson = await findByIdOrCustomId(VideoLesson, req.params.id);
    if (!lesson) {
      return res.status(404).json({ error: 'Vídeo-aula não encontrada' });
    }

    const question = await Question.create({
      id: generateId('q'),
      videoLessonId: lesson.id,
      userId: req.user.id,
      userName: req.user.name,
      text: req.body.text
    });

    res.status(201).json(question.toJSON());
  } catch (error) {
    next(error);
  }
};

// PATCH /api/questions/:id/answer — só o criador da vídeo-aula da dúvida.
// Serve tanto para responder quanto para editar uma resposta já existente.
export const answerQuestion = async (req, res, next) => {
  try {
    const question = await findByIdOrCustomId(Question, req.params.id);
    if (!question) {
      return res.status(404).json({ error: 'Dúvida não encontrada' });
    }

    const lesson = await findByIdOrCustomId(VideoLesson, question.videoLessonId);
    if (!lesson || lesson.creatorId !== req.user.id) {
      return res.status(403).json({
        error: 'Acesso negado',
        message: 'Apenas o criador da vídeo-aula pode responder esta dúvida.'
      });
    }

    question.answer = req.body.answer;
    question.answeredAt = new Date();
    await question.save();

    res.status(200).json(question.toJSON());
  } catch (error) {
    next(error);
  }
};
