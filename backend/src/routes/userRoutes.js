import { Router } from 'express';
import { getUsers, getUserById, createUser, updateUser, deleteUser, toggleFollow } from '../controllers/userController.js';
import { requireAuth, requireRole } from '../middlewares/authMiddleware.js';
import { validate } from '../middlewares/validate.js';
import { createUserSchema, updateUserSchema } from '../schemas/userSchema.js';

const router = Router();

router.get('/', requireAuth, getUsers);
router.get('/:id', requireAuth, getUserById);
router.post('/', requireAuth, requireRole('admin'), validate(createUserSchema), createUser);
router.patch('/:id', requireAuth, validate(updateUserSchema), updateUser);
router.put('/:id', requireAuth, validate(updateUserSchema), updateUser);
router.delete('/:id', requireAuth, deleteUser);
router.post('/:id/follow', requireAuth, requireRole('user', 'creator', 'admin'), toggleFollow);

export default router;
