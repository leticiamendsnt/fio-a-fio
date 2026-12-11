import { Router } from 'express';
import {
  getPurchases,
  getPurchaseById,
  createPurchase,
  updatePurchase,
  deletePurchase
} from '../controllers/purchaseController.js';
import { requireAuth } from '../middlewares/authMiddleware.js';
import { validate } from '../middlewares/validate.js';
import { createPurchaseSchema, updatePurchaseSchema } from '../schemas/purchaseSchema.js';

const router = Router();

router.get('/', requireAuth, getPurchases);
router.get('/:id', requireAuth, getPurchaseById);
router.post('/', requireAuth, validate(createPurchaseSchema), createPurchase);
router.patch('/:id', requireAuth, validate(updatePurchaseSchema), updatePurchase);
router.put('/:id', requireAuth, validate(updatePurchaseSchema), updatePurchase);
router.delete('/:id', requireAuth, deletePurchase);

export default router;
