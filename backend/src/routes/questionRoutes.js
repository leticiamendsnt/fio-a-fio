import { Router } from 'express';
import { answerQuestion } from '../controllers/questionController.js';
import { requireAuth } from '../middlewares/authMiddleware.js';
import { validate } from '../middlewares/validate.js';
import { answerQuestionSchema } from '../schemas/questionSchema.js';

const router = Router();

router.patch('/:id/answer', requireAuth, validate(answerQuestionSchema), answerQuestion);

export default router;
