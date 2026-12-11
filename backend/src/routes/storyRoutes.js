import { Router } from 'express';
import { getStories, createStory, deleteStory } from '../controllers/storyController.js';
import { requireAuth } from '../middlewares/authMiddleware.js';
import { validate } from '../middlewares/validate.js';
import { createStorySchema } from '../schemas/storySchema.js';

const router = Router();

router.get('/', getStories);
router.post('/', requireAuth, validate(createStorySchema), createStory);
router.delete('/:id', requireAuth, deleteStory);

export default router;
