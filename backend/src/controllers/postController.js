import { Post } from '../models/Post.js';
import { User } from '../models/User.js';
import { Comment } from '../models/Comment.js';
import { findByIdOrCustomId, generateId } from '../utils/helpers.js';

const buildSafeAuthor = (userDoc, fallbackSnapshot) => {
  if (userDoc) {
    return {
      id: userDoc.id,
      name: userDoc.name,
      username: userDoc.username,
      avatar: userDoc.avatar,
      verified: Boolean(userDoc.verifiedCreator)
    };
  }
  return fallbackSnapshot || { name: 'Usuária Fio a Fio', username: 'fioafio', avatar: '', verified: false };
};

export const getPosts = async (req, res, next) => {
  try {
    const { category, authorId, includeRemoved, q } = req.query;
    const filter = {};
    const canSeeRemoved = includeRemoved === 'true' && req.user?.role === 'admin';

    if (!canSeeRemoved) {
      filter.moderationStatus = { $nin: ['removed', 'pending'] };
    }

    if (category && category !== 'Todas') {
      filter.category = category;
    }

    if (authorId) {
      filter.authorId = authorId;
    }

    if (q) {
      filter.$or = [
        { title: { $regex: q, $options: 'i' } },
        { content: { $regex: q, $options: 'i' } }
      ];
    }

    const posts = await Post.find(filter).sort({ createdAt: -1 }).exec();
    const authorIds = [...new Set(posts.map((p) => p.authorId).filter(Boolean))];
    const authors = authorIds.length ? await User.find({ id: { $in: authorIds } }).exec() : [];
    const authorById = new Map(authors.map((u) => [u.id, u]));

    const enriched = posts.map((p) => {
      const json = p.toJSON();
      const authorDoc = authorById.get(p.authorId);
      json.author = buildSafeAuthor(authorDoc, json.authorSnapshot);
      json.isLiked = req.user ? Boolean(p.likedBy?.includes(req.user.id)) : false;
      return json;
    });

    res.status(200).json(enriched);
  } catch (error) {
    next(error);
  }
};

export const getPostById = async (req, res, next) => {
  try {
    const post = await findByIdOrCustomId(Post, req.params.id);
    if (!post) {
      return res.status(404).json({ error: 'Publicação não encontrada' });
    }

    const isHidden = ['removed', 'pending'].includes(post.moderationStatus);
    if (isHidden && req.user?.role !== 'admin' && req.user?.id !== post.authorId) {
      return res.status(404).json({ error: 'Publicação não encontrada' });
    }

    const authorDoc = await findByIdOrCustomId(User, post.authorId);
    const json = post.toJSON();
    json.author = buildSafeAuthor(authorDoc, json.authorSnapshot);
    json.isLiked = req.user ? Boolean(post.likedBy?.includes(req.user.id)) : false;

    res.status(200).json(json);
  } catch (error) {
    next(error);
  }
};

export const createPost = async (req, res, next) => {
  try {
    const { title, content, category, image, imageName } = req.body;
    const author = req.user;

    const post = new Post({
      id: generateId('post'),
      authorId: author.id,
      authorSnapshot: {
        name: author.name,
        username: author.username,
        avatar: author.avatar,
        verified: Boolean(author.verifiedCreator)
      },
      title,
      content,
      category: category || 'Dicas & Tutoriais',
      image: image || '',
      imageName: imageName || '',
      likesCount: 0,
      isLiked: false,
      likedBy: [],
      commentsCount: 0,
      timeAgo: 'Agora mesmo',
      moderationStatus: 'approved'
    });

    await post.save();
    const json = post.toJSON();
    json.author = buildSafeAuthor(author, json.authorSnapshot);
    res.status(201).json(json);
  } catch (error) {
    next(error);
  }
};

export const updatePost = async (req, res, next) => {
  try {
    const post = await findByIdOrCustomId(Post, req.params.id);
    if (!post) {
      return res.status(404).json({ error: 'Publicação não encontrada' });
    }

    const isAdmin = req.user.role === 'admin';
    const isOwner = post.authorId === req.user.id;

    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        error: 'Acesso negado',
        message: 'Você não tem permissão para editar a publicação de outro usuário.'
      });
    }

    const { title, content, category, image, imageName, moderationStatus, moderatedAt } = req.body;

    if (!isAdmin && (moderationStatus !== undefined || moderatedAt !== undefined)) {
      return res.status(403).json({
        error: 'Acesso negado',
        message: 'Apenas administradores podem alterar o status de moderação.'
      });
    }

    if (title !== undefined) post.title = title;
    if (content !== undefined) post.content = content;
    if (category !== undefined) post.category = category;
    if (image !== undefined) post.image = image;
    if (imageName !== undefined) post.imageName = imageName;

    if (isAdmin) {
      if (moderationStatus !== undefined) post.moderationStatus = moderationStatus;
      if (moderatedAt !== undefined) post.moderatedAt = moderatedAt;
    }

    await post.save();
    res.status(200).json(post.toJSON());
  } catch (error) {
    next(error);
  }
};

export const deletePost = async (req, res, next) => {
  try {
    const post = await findByIdOrCustomId(Post, req.params.id);
    if (!post) {
      return res.status(404).json({ error: 'Publicação não encontrada' });
    }

    if (post.authorId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        error: 'Acesso negado',
        message: 'Você não tem permissão para excluir a publicação de outro usuário.'
      });
    }

    await post.deleteOne();
    await Comment.deleteMany({ postId: post.id });

    res.status(200).json({ message: 'Publicação removida com sucesso', id: req.params.id });
  } catch (error) {
    next(error);
  }
};

export const toggleLikePost = async (req, res, next) => {
  try {
    const post = await findByIdOrCustomId(Post, req.params.id);
    if (!post) {
      return res.status(404).json({ error: 'Publicação não encontrada' });
    }

    const userId = req.user.id;
    const hasLiked = post.likedBy?.includes(userId) || false;

    if (hasLiked) {
      post.likedBy = post.likedBy.filter(id => id !== userId);
      post.likesCount = Math.max(0, post.likesCount - 1);
      post.isLiked = false;
    } else {
      if (!post.likedBy) post.likedBy = [];
      post.likedBy.push(userId);
      post.likesCount += 1;
      post.isLiked = true;
    }

    await post.save();
    res.status(200).json(post.toJSON());
  } catch (error) {
    next(error);
  }
};
