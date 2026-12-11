import { VideoLesson } from '../models/VideoLesson.js';
import { User } from '../models/User.js';
import { Review } from '../models/Review.js';
import { findByIdOrCustomId, generateId } from '../utils/helpers.js';

const buildSafeCreator = (creatorDoc, fallbackBio) => ({
  id: creatorDoc?.id || null,
  name: creatorDoc?.name || 'Professora Fio a Fio',
  username: creatorDoc?.username || 'professora',
  avatar: creatorDoc?.avatar || '',
  bio: fallbackBio || creatorDoc?.bio || '',
  verifiedCreator: Boolean(creatorDoc?.verifiedCreator)
});

export const getVideoLessons = async (req, res, next) => {
  try {
    const { category, level, creatorId, q } = req.query;
    const filter = {};

    if (category && category !== 'Todas') {
      filter.category = category;
    }

    if (level && level !== 'Todos') {
      filter.level = level;
    }

    if (creatorId) {
      filter.creatorId = creatorId;
    }

    if (q) {
      filter.$or = [
        { title: { $regex: q, $options: 'i' } },
        { subtitle: { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } }
      ];
    }

    const lessons = await VideoLesson.find(filter).sort({ createdAt: -1 }).exec();
    const creatorIds = [...new Set(lessons.map((v) => v.creatorId).filter(Boolean))];
    const creators = creatorIds.length ? await User.find({ id: { $in: creatorIds } }).exec() : [];
    const creatorById = new Map(creators.map((u) => [u.id, u]));

    const enriched = lessons.map((v) => {
      const json = v.toJSON();
      json.creator = buildSafeCreator(creatorById.get(v.creatorId), v.creatorBio);
      return json;
    });

    res.status(200).json(enriched);
  } catch (error) {
    next(error);
  }
};

export const getVideoLessonById = async (req, res, next) => {
  try {
    const lesson = await findByIdOrCustomId(VideoLesson, req.params.id);
    if (!lesson) {
      return res.status(404).json({ error: 'Vídeo-aula não encontrada' });
    }
    const creatorDoc = await findByIdOrCustomId(User, lesson.creatorId);
    const json = lesson.toJSON();
    json.creator = buildSafeCreator(creatorDoc, lesson.creatorBio);
    res.status(200).json(json);
  } catch (error) {
    next(error);
  }
};

export const createVideoLesson = async (req, res, next) => {
  try {
    const data = { ...req.body };
    const creator = req.user;

    const lesson = new VideoLesson({
      ...data,
      id: generateId('aula'),
      creatorId: creator.id,
      creatorBio: data.creatorBio || creator.bio || '',
      rating: 5.0,
      reviewsCount: 0,
      studentsCount: 0,
      isActive: true,
      moderationStatus: 'approved'
    });

    await lesson.save();
    const json = lesson.toJSON();
    json.creator = buildSafeCreator(creator, lesson.creatorBio);
    res.status(201).json(json);
  } catch (error) {
    next(error);
  }
};

export const updateVideoLesson = async (req, res, next) => {
  try {
    const lesson = await findByIdOrCustomId(VideoLesson, req.params.id);
    if (!lesson) {
      return res.status(404).json({ error: 'Vídeo-aula não encontrada' });
    }

    const isAdmin = req.user.role === 'admin';
    const isOwner = lesson.creatorId === req.user.id;

    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        error: 'Acesso negado',
        message: 'Você não tem permissão para alterar a vídeo-aula de outra criadora.'
      });
    }

    const {
      title,
      subtitle,
      category,
      price,
      level,
      duration,
      description,
      thumbnail,
      videoUrl,
      requirements,
      whatYouWillLearn,
      modules,
      isActive,
      moderationStatus,
      moderatedAt
    } = req.body;

    if (!isAdmin && (moderationStatus !== undefined || moderatedAt !== undefined || isActive !== undefined)) {
      return res.status(403).json({
        error: 'Acesso negado',
        message: 'Apenas administradores podem alterar o status de moderação ou ativação da aula.'
      });
    }

    if (title !== undefined) lesson.title = title;
    if (subtitle !== undefined) lesson.subtitle = subtitle;
    if (category !== undefined) lesson.category = category;
    if (price !== undefined) lesson.price = price;
    if (level !== undefined) lesson.level = level;
    if (duration !== undefined) lesson.duration = duration;
    if (description !== undefined) lesson.description = description;
    if (thumbnail !== undefined) lesson.thumbnail = thumbnail;
    if (videoUrl !== undefined) lesson.videoUrl = videoUrl;
    if (requirements !== undefined) lesson.requirements = requirements;
    if (whatYouWillLearn !== undefined) lesson.whatYouWillLearn = whatYouWillLearn;
    if (modules !== undefined) lesson.modules = modules;

    if (isAdmin) {
      if (isActive !== undefined) lesson.isActive = isActive;
      if (moderationStatus !== undefined) lesson.moderationStatus = moderationStatus;
      if (moderatedAt !== undefined) lesson.moderatedAt = moderatedAt;
    }

    await lesson.save();
    res.status(200).json(lesson.toJSON());
  } catch (error) {
    next(error);
  }
};

export const deleteVideoLesson = async (req, res, next) => {
  try {
    const lesson = await findByIdOrCustomId(VideoLesson, req.params.id);
    if (!lesson) {
      return res.status(404).json({ error: 'Vídeo-aula não encontrada' });
    }

    if (lesson.creatorId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        error: 'Acesso negado',
        message: 'Você não tem permissão para excluir a vídeo-aula de outra criadora.'
      });
    }

    await lesson.deleteOne();
    res.status(200).json({ message: 'Vídeo-aula removida com sucesso', id: req.params.id });
  } catch (error) {
    next(error);
  }
};

/**
 * Registra uma nova avaliação (Review) para a vídeo-aula no MongoDB
 * e recalcula a média geral de estrelas da aula.
 */
export const createLessonReview = async (req, res, next) => {
  try {
    const lesson = await findByIdOrCustomId(VideoLesson, req.params.id);
    if (!lesson) {
      return res.status(404).json({ error: 'Vídeo-aula não encontrada' });
    }

    const reviewer = req.user;
    const reviewId = generateId('rev');
    const newReview = new Review({
      id: reviewId,
      lessonId: lesson.id,
      userId: reviewer.id,
      userName: reviewer.name || 'Aluna Fio a Fio',
      userAvatar: reviewer.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      rating: Number(req.body.rating),
      comment: req.body.comment.trim()
    });

    await newReview.save();

    // Recalcula a média real de avaliações da vídeo-aula
    const allReviews = await Review.find({ lessonId: lesson.id }).exec();
    const totalRating = allReviews.reduce((sum, r) => sum + Number(r.rating || 0), 0);
    const avgRating = allReviews.length > 0 ? Number((totalRating / allReviews.length).toFixed(1)) : 5.0;

    lesson.rating = avgRating;
    lesson.reviewsCount = allReviews.length;
    await lesson.save();

    res.status(201).json({
      message: 'Avaliação registrada com sucesso no banco de dados!',
      review: newReview.toJSON(),
      updatedRating: lesson.rating,
      reviewsCount: lesson.reviewsCount
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Retorna todas as avaliações registradas no banco para uma vídeo-aula
 */
export const getLessonReviews = async (req, res, next) => {
  try {
    const lesson = await findByIdOrCustomId(VideoLesson, req.params.id);
    if (!lesson) {
      return res.status(404).json({ error: 'Vídeo-aula não encontrada' });
    }

    const reviews = await Review.find({ lessonId: lesson.id }).sort({ createdAt: -1 }).exec();
    res.status(200).json(reviews.map(r => r.toJSON()));
  } catch (error) {
    next(error);
  }
};
