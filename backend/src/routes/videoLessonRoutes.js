import { Router } from 'express';
import {
  getVideoLessons,
  getVideoLessonById,
  createVideoLesson,
  updateVideoLesson,
  deleteVideoLesson,
  createLessonReview,
  getLessonReviews
} from '../controllers/videoLessonController.js';
import { requireAuth, requireRole } from '../middlewares/authMiddleware.js';
import { validate } from '../middlewares/validate.js';
import { createVideoLessonSchema, updateVideoLessonSchema } from '../schemas/videoLessonSchema.js';
import { createReviewSchema } from '../schemas/reviewSchema.js';
import { getLessonQuestions, createLessonQuestion } from '../controllers/questionController.js';
import { createQuestionSchema } from '../schemas/questionSchema.js';

const router = Router();

router.get('/', getVideoLessons);
router.get('/:id', getVideoLessonById);
router.post('/', requireAuth, requireRole('creator', 'admin'), validate(createVideoLessonSchema), createVideoLesson);
router.patch('/:id', requireAuth, requireRole('creator', 'admin'), validate(updateVideoLessonSchema), updateVideoLesson);
router.put('/:id', requireAuth, requireRole('creator', 'admin'), validate(updateVideoLessonSchema), updateVideoLesson);
router.delete('/:id', requireAuth, requireRole('creator', 'admin'), deleteVideoLesson);

// Rotas de Avaliação (Reviews)
router.get('/:id/reviews', getLessonReviews);
router.post('/:id/reviews', requireAuth, validate(createReviewSchema), createLessonReview);

// Rotas de Dúvidas (Questions)
router.get('/:id/questions', getLessonQuestions);
router.post('/:id/questions', requireAuth, validate(createQuestionSchema), createLessonQuestion);

export default router;
