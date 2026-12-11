import { Router } from 'express';
import {
  getConversations,
  createConversation,
  updateConversation,
  getMessages,
  createMessage,
  updateMessage
} from '../controllers/chatController.js';
import { requireAuth } from '../middlewares/authMiddleware.js';
import { validate } from '../middlewares/validate.js';
import {
  createConversationSchema,
  updateConversationSchema,
  createMessageSchema
} from '../schemas/chatSchema.js';

export const conversationRouter = Router();
conversationRouter.get('/', requireAuth, getConversations);
conversationRouter.post('/', requireAuth, validate(createConversationSchema), createConversation);
conversationRouter.patch('/:id', requireAuth, validate(updateConversationSchema), updateConversation);
conversationRouter.put('/:id', requireAuth, validate(updateConversationSchema), updateConversation);

export const messageRouter = Router();
messageRouter.get('/', requireAuth, getMessages);
messageRouter.post('/', requireAuth, validate(createMessageSchema), createMessage);
messageRouter.patch('/:id', requireAuth, updateMessage);
messageRouter.put('/:id', requireAuth, updateMessage);
