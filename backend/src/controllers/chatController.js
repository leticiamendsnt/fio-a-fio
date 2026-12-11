import { Conversation } from '../models/Conversation.js';
import { Message } from '../models/Message.js';
import { User } from '../models/User.js';
import { findByIdOrCustomId, generateId } from '../utils/helpers.js';
import { broadcastWebSocketMessage } from '../services/websocketService.js';

const buildSafeParticipant = (userDoc) => ({
  id: userDoc.id,
  name: userDoc.name,
  username: userDoc.username,
  avatar: userDoc.avatar,
  role: userDoc.role,
  verifiedCreator: Boolean(userDoc.verifiedCreator)
});

export const getConversations = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const conversations = await Conversation.find({ participantIds: userId }).sort({ updatedAt: -1 }).exec();

    const allParticipantIds = [...new Set(conversations.flatMap((c) => c.participantIds || []))];
    const users = allParticipantIds.length ? await User.find({ id: { $in: allParticipantIds } }).exec() : [];
    const userById = new Map(users.map((u) => [u.id, buildSafeParticipant(u)]));

    const enriched = conversations.map((c) => {
      const json = c.toJSON();
      json.participants = (json.participantIds || []).map((id) => userById.get(id)).filter(Boolean);
      return json;
    });

    res.status(200).json(enriched);
  } catch (error) {
    next(error);
  }
};

export const createConversation = async (req, res, next) => {
  try {
    const currentUserId = req.user.id;
    const rawParticipants = Array.isArray(req.body.participantIds) ? req.body.participantIds.filter(Boolean) : [];
    let uniqueParticipants = [...new Set(rawParticipants)];

    // Se enviou apenas o destinatário, inclui o usuário autenticado; se enviou 2+ outros usuários sem si mesmo, bloqueia
    if (!uniqueParticipants.includes(currentUserId)) {
      if (uniqueParticipants.length === 1) {
        uniqueParticipants = [currentUserId, uniqueParticipants[0]];
      } else {
        return res.status(403).json({
          error: 'Acesso negado',
          message: 'Você não pode criar conversas em nome de outros usuários.'
        });
      }
    }

    if (uniqueParticipants.length < 2) {
      return res.status(400).json({
        error: 'Erro de validação',
        message: 'Uma conversa precisa de pelo menos 2 participantes distintos.'
      });
    }

    const existing = await Conversation.findOne({
      participantIds: { $all: uniqueParticipants, $size: uniqueParticipants.length }
    }).exec();
    if (existing) {
      return res.status(200).json(existing.toJSON());
    }

    const conversation = new Conversation({
      id: generateId('conv'),
      participantIds: uniqueParticipants,
      unreadCount: req.body.unreadCount || 0
    });
    await conversation.save();
    res.status(201).json(conversation.toJSON());
  } catch (error) {
    next(error);
  }
};

export const updateConversation = async (req, res, next) => {
  try {
    const conversation = await findByIdOrCustomId(Conversation, req.params.id);
    if (!conversation) {
      return res.status(404).json({ error: 'Conversa não encontrada' });
    }

    const isParticipant = conversation.participantIds?.includes(req.user.id);
    if (!isParticipant && req.user.role !== 'admin') {
      return res.status(403).json({
        error: 'Acesso negado',
        message: 'Você não tem permissão para alterar esta conversa.'
      });
    }

    if (req.body.unreadCount !== undefined) {
      conversation.unreadCount = req.body.unreadCount;
    }
    if (req.user.role === 'admin' && Array.isArray(req.body.participantIds)) {
      conversation.participantIds = [...new Set(req.body.participantIds.filter(Boolean))];
    }

    await conversation.save();
    res.status(200).json(conversation.toJSON());
  } catch (error) {
    next(error);
  }
};

export const getMessages = async (req, res, next) => {
  try {
    const { conversationId } = req.query;
    const userId = req.user.id;
    const isAdmin = req.user.role === 'admin';

    if (conversationId) {
      const conversation = await findByIdOrCustomId(Conversation, conversationId);
      if (!conversation) {
        return res.status(404).json({ error: 'Conversa não encontrada' });
      }
      if (!conversation.participantIds?.includes(userId) && !isAdmin) {
        return res.status(403).json({
          error: 'Acesso negado',
          message: 'Você não tem permissão para ler mensagens desta conversa.'
        });
      }
      const messages = await Message.find({ conversationId: conversation.id }).sort({ createdAt: 1 }).exec();
      return res.status(200).json(messages.map(m => m.toJSON()));
    }

    if (isAdmin) {
      const allMessages = await Message.find().sort({ createdAt: 1 }).exec();
      return res.status(200).json(allMessages.map(m => m.toJSON()));
    }

    const userConversations = await Conversation.find({ participantIds: userId }).select('id').exec();
    const convIds = userConversations.map(c => c.id);
    const messages = await Message.find({ conversationId: { $in: convIds } }).sort({ createdAt: 1 }).exec();
    res.status(200).json(messages.map(m => m.toJSON()));
  } catch (error) {
    next(error);
  }
};

export const createMessage = async (req, res, next) => {
  try {
    const { conversationId, text, timestamp, read } = req.body;
    const conversation = await findByIdOrCustomId(Conversation, conversationId);
    if (!conversation) {
      return res.status(404).json({ error: 'Conversa não encontrada' });
    }

    if (!conversation.participantIds?.includes(req.user.id)) {
      return res.status(403).json({
        error: 'Acesso negado',
        message: 'Você não participa desta conversa.'
      });
    }

    const message = new Message({
      id: generateId('msg'),
      conversationId: conversation.id,
      senderId: req.user.id,
      text,
      timestamp: timestamp || new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      read: read ?? false
    });
    await message.save();

    // Notifica apenas participantes conectados via WebSocket em tempo real
    broadcastWebSocketMessage(message.toJSON(), conversation.participantIds);

    conversation.updatedAt = new Date();
    await conversation.save();

    res.status(201).json(message.toJSON());
  } catch (error) {
    next(error);
  }
};

export const updateMessage = async (req, res, next) => {
  try {
    const message = await findByIdOrCustomId(Message, req.params.id);
    if (!message) {
      return res.status(404).json({ error: 'Mensagem não encontrada' });
    }

    const conversation = await findByIdOrCustomId(Conversation, message.conversationId);
    const isParticipant = conversation?.participantIds?.includes(req.user.id);

    if (!isParticipant && req.user.role !== 'admin') {
      return res.status(403).json({
        error: 'Acesso negado',
        message: 'Você não tem permissão para alterar esta mensagem.'
      });
    }

    if (req.body.read !== undefined) {
      message.read = Boolean(req.body.read);
    }
    if (req.body.text !== undefined) {
      if (message.senderId !== req.user.id && req.user.role !== 'admin') {
        return res.status(403).json({
          error: 'Acesso negado',
          message: 'Apenas o autor pode editar o texto da mensagem.'
        });
      }
      message.text = String(req.body.text).trim();
    }

    await message.save();
    res.status(200).json(message.toJSON());
  } catch (error) {
    next(error);
  }
};
