import { Comment } from '../models/Comment.js';
import { Post } from '../models/Post.js';
import { User } from '../models/User.js';
import { findByIdOrCustomId, generateId } from '../utils/helpers.js';

export const getComments = async (req, res, next) => {
  try {
    const { postId } = req.query;
    const filter = postId ? { postId } : {};
    const comments = await Comment.find(filter).sort({ createdAt: 1 }).exec();
    const authorIds = [...new Set(comments.map((c) => c.authorId).filter(Boolean))];
    const authors = authorIds.length ? await User.find({ id: { $in: authorIds } }).exec() : [];
    const authorById = new Map(authors.map((u) => [u.id, u]));

    const enriched = comments.map((c) => {
      const json = c.toJSON();
      const authorDoc = authorById.get(c.authorId);
      json.author = authorDoc
        ? { id: authorDoc.id, name: authorDoc.name, username: authorDoc.username, avatar: authorDoc.avatar }
        : (json.authorSnapshot || { name: 'Pessoa da comunidade', avatar: '' });
      return json;
    });

    res.status(200).json(enriched);
  } catch (error) {
    next(error);
  }
};

export const createComment = async (req, res, next) => {
  try {
    const { postId, text } = req.body;
    const post = await findByIdOrCustomId(Post, postId);
    if (!post) {
      return res.status(404).json({ error: 'Publicação não encontrada' });
    }

    const author = req.user;
    const comment = new Comment({
      id: generateId('c'),
      postId: post.id,
      authorId: author.id,
      authorSnapshot: {
        name: author.name,
        username: author.username,
        avatar: author.avatar
      },
      text,
      timeAgo: 'Agora mesmo'
    });

    await comment.save();
    await Post.updateOne({ id: post.id }, { $inc: { commentsCount: 1 } });

    const json = comment.toJSON();
    json.author = { id: author.id, name: author.name, username: author.username, avatar: author.avatar };
    res.status(201).json(json);
  } catch (error) {
    next(error);
  }
};

export const deleteComment = async (req, res, next) => {
  try {
    const comment = await findByIdOrCustomId(Comment, req.params.id);
    if (!comment) {
      return res.status(404).json({ error: 'Comentário não encontrado' });
    }

    const post = comment.postId ? await findByIdOrCustomId(Post, comment.postId) : null;
    const isCommentOwner = comment.authorId === req.user.id;
    const isPostOwner = post && post.authorId === req.user.id;
    const isAdmin = req.user.role === 'admin';

    if (!isCommentOwner && !isPostOwner && !isAdmin) {
      return res.status(403).json({
        error: 'Acesso negado',
        message: 'Você não tem permissão para excluir este comentário.'
      });
    }

    await comment.deleteOne();

    if (comment.postId) {
      await Post.updateOne({ id: comment.postId, commentsCount: { $gt: 0 } }, { $inc: { commentsCount: -1 } });
    }

    res.status(200).json({ message: 'Comentário removido com sucesso', id: req.params.id });
  } catch (error) {
    next(error);
  }
};
