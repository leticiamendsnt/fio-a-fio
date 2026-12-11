import { Router } from 'express';
import { getPosts, getPostById, createPost, updatePost, deletePost, toggleLikePost } from '../controllers/postController.js';
import { requireAuth, optionalAuth } from '../middlewares/authMiddleware.js';
import { validate } from '../middlewares/validate.js';
import { createPostSchema, updatePostSchema } from '../schemas/postSchema.js';

const router = Router();

router.get('/', optionalAuth, getPosts);
router.get('/:id', optionalAuth, getPostById);
router.post('/', requireAuth, validate(createPostSchema), createPost);
router.patch('/:id', requireAuth, validate(updatePostSchema), updatePost);
router.put('/:id', requireAuth, validate(updatePostSchema), updatePost);
router.delete('/:id', requireAuth, deletePost);
router.post('/:id/like', requireAuth, toggleLikePost);

export default router;
