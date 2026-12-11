import { Story } from '../models/Story.js';
import { User } from '../models/User.js';
import { findByIdOrCustomId, generateId } from '../utils/helpers.js';

export const getStories = async (req, res, next) => {
  try {
    // Retorna stories que ainda não expiraram
    const stories = await Story.find().sort({ createdAt: -1 }).exec();
    const authorIds = [...new Set(stories.map((s) => s.authorId).filter(Boolean))];
    const authors = authorIds.length ? await User.find({ id: { $in: authorIds } }).exec() : [];
    const authorById = new Map(authors.map((u) => [u.id, u]));

    const enriched = stories.map((s) => {
      const json = s.toJSON();
      const authorDoc = authorById.get(s.authorId);
      json.authorName = authorDoc?.name || json.authorNameSnapshot || 'Usuária Fio a Fio';
      json.avatar = authorDoc?.avatar || json.avatarSnapshot || '';
      return json;
    });

    res.status(200).json(enriched);
  } catch (error) {
    next(error);
  }
};

export const createStory = async (req, res, next) => {
  try {
    const { mediaUrl, caption } = req.body;
    const author = req.user;

    const story = new Story({
      id: generateId('story'),
      authorId: author.id,
      authorNameSnapshot: author.name,
      avatarSnapshot: author.avatar,
      mediaUrl,
      caption: caption || '',
      hasStory: true,
      hasUnseen: true,
      createdAt: 'Agora'
    });

    await story.save();
    const json = story.toJSON();
    json.authorName = author.name;
    json.avatar = author.avatar;
    res.status(201).json(json);
  } catch (error) {
    next(error);
  }
};

export const deleteStory = async (req, res, next) => {
  try {
    const story = await findByIdOrCustomId(Story, req.params.id);
    if (!story) {
      return res.status(404).json({ error: 'Story não encontrado' });
    }

    if (story.authorId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        error: 'Acesso negado',
        message: 'Você não tem permissão para excluir o story de outro usuário.'
      });
    }

    await story.deleteOne();
    res.status(200).json({ message: 'Story removido com sucesso', id: req.params.id });
  } catch (error) {
    next(error);
  }
};
