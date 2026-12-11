import { User } from '../models/User.js';
import { findByIdOrCustomId, generateId } from '../utils/helpers.js';

const serializeUserForRequester = (targetUser, requester) => {
  if (!requester) return targetUser.toPublicJSON();
  if (requester.role === 'admin' || requester.id === targetUser.id) {
    return targetUser.toJSON();
  }
  return targetUser.toPublicJSON();
};

export const getUsers = async (req, res, next) => {
  try {
    const { role, q } = req.query;
    const filter = {};

    if (role) {
      filter.role = role;
    }

    if (q) {
      const orFilters = [
        { name: { $regex: q, $options: 'i' } },
        { username: { $regex: q, $options: 'i' } }
      ];
      if (req.user?.role === 'admin') {
        orFilters.push({ email: { $regex: q, $options: 'i' } });
      }
      filter.$or = orFilters;
    }

    const users = await User.find(filter).sort({ createdAt: -1 }).exec();
    res.status(200).json(users.map((u) => serializeUserForRequester(u, req.user)));
  } catch (error) {
    next(error);
  }
};

export const getUserById = async (req, res, next) => {
  try {
    const user = await findByIdOrCustomId(User, req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'Usuário não encontrado' });
    }
    res.status(200).json(serializeUserForRequester(user, req.user));
  } catch (error) {
    next(error);
  }
};

export const createUser = async (req, res, next) => {
  try {
    const data = { ...req.body };
    if (!data.id) {
      data.id = generateId('usr');
    }
    const user = new User(data);
    await user.save();
    res.status(201).json(user.toJSON());
  } catch (error) {
    next(error);
  }
};

export const updateUser = async (req, res, next) => {
  try {
    const targetUser = await findByIdOrCustomId(User, req.params.id);
    if (!targetUser) {
      return res.status(404).json({ error: 'Usuário não encontrado' });
    }

    const isAdmin = req.user.role === 'admin';
    const isOwner = targetUser.id === req.user.id;

    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        error: 'Acesso negado',
        message: 'Você não tem permissão para alterar a conta de outro usuário.'
      });
    }

    const {
      name,
      username,
      email,
      password,
      role,
      avatar,
      bio,
      location,
      status,
      isSuspended,
      suspendedAt,
      verifiedCreator
    } = req.body;

    if (!isAdmin) {
      if (role !== undefined && !['user', 'creator'].includes(role)) {
        return res.status(403).json({
          error: 'Acesso negado',
          message: 'Você não tem permissão para atribuir este perfil.'
        });
      }

      if (
        isSuspended !== undefined ||
        suspendedAt !== undefined ||
        status !== undefined ||
        verifiedCreator !== undefined
      ) {
        return res.status(403).json({
          error: 'Acesso negado',
          message: 'Apenas administradores podem alterar o status de moderação da conta.'
        });
      }
    }

    if (name !== undefined) targetUser.name = name;
    if (username !== undefined) targetUser.username = username;
    if (email !== undefined) targetUser.email = email;
    if (password !== undefined) targetUser.password = password; // Hash via pre('save')
    if (avatar !== undefined) targetUser.avatar = avatar;
    if (bio !== undefined) targetUser.bio = bio;
    if (location !== undefined) targetUser.location = location;

    if (role !== undefined) {
      targetUser.role = role;
      if (!isAdmin) {
        targetUser.verifiedCreator = role === 'creator';
      }
    }

    if (isAdmin) {
      if (status !== undefined) targetUser.status = status;
      if (isSuspended !== undefined) {
        targetUser.isSuspended = isSuspended;
        targetUser.status = isSuspended ? 'Suspenso' : 'Ativo';
      }
      if (suspendedAt !== undefined) targetUser.suspendedAt = suspendedAt;
      if (verifiedCreator !== undefined) targetUser.verifiedCreator = verifiedCreator;
    }

    await targetUser.save();
    res.status(200).json(targetUser.toJSON());
  } catch (error) {
    next(error);
  }
};

export const deleteUser = async (req, res, next) => {
  try {
    const targetUser = await findByIdOrCustomId(User, req.params.id);
    if (!targetUser) {
      return res.status(404).json({ error: 'Usuário não encontrado' });
    }

    if (targetUser.id !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        error: 'Acesso negado',
        message: 'Você não tem permissão para excluir a conta de outro usuário.'
      });
    }

    await targetUser.deleteOne();
    res.status(200).json({ message: 'Usuário removido com sucesso', id: req.params.id });
  } catch (error) {
    next(error);
  }
};

export const toggleFollow = async (req, res, next) => {
  try {
    const targetUserId = req.params.id;
    const currentUserId = req.user.id;

    const targetUser = await findByIdOrCustomId(User, targetUserId);
    const currentUser = await findByIdOrCustomId(User, currentUserId);

    if (!targetUser || !currentUser) {
      return res.status(404).json({ error: 'Usuário não encontrado' });
    }

    if (targetUser.id === currentUser.id) {
      return res.status(400).json({ error: 'Você não pode seguir a si mesma.' });
    }

    if (!Array.isArray(currentUser.following)) currentUser.following = [];
    if (!Array.isArray(currentUser.followers)) currentUser.followers = [];
    if (!Array.isArray(targetUser.followers)) targetUser.followers = [];
    if (!Array.isArray(targetUser.following)) targetUser.following = [];

    const isFollowing = currentUser.following.includes(targetUser.id);

    if (isFollowing) {
      currentUser.following = currentUser.following.filter(id => id !== targetUser.id);
      currentUser.followingCount = Math.max(0, currentUser.followingCount - 1);

      targetUser.followers = targetUser.followers.filter(id => id !== currentUser.id);
      targetUser.followersCount = Math.max(0, targetUser.followersCount - 1);
    } else {
      currentUser.following.push(targetUser.id);
      currentUser.followingCount += 1;

      targetUser.followers.push(currentUser.id);
      targetUser.followersCount += 1;
    }

    await currentUser.save();
    await targetUser.save();

    res.status(200).json({
      isFollowing: !isFollowing,
      followersCount: targetUser.followersCount
    });
  } catch (error) {
    next(error);
  }
};
