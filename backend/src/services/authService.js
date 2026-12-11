import { User } from '../models/User.js';
import { generateId, findByIdOrCustomId } from '../utils/helpers.js';
import { generateToken, generateRefreshToken, verifyToken, verifyRefreshToken } from '../utils/jwt.js';

const buildAuthPayload = (user) => ({
  id: user.id,
  email: user.email,
  role: user.role
});

export const authService = {
  async register({ name, username, email, password, role, isCreator, avatar, bio, location }) {
    if (!email || !password || !name) {
      const error = new Error('Nome, e-mail e senha são obrigatórios.');
      error.statusCode = 400;
      throw error;
    }

    if (role && !['user', 'creator'].includes(role)) {
      const error = new Error('Não é permitido realizar cadastro com este perfil.');
      error.statusCode = 403;
      throw error;
    }

    const cleanEmail = email.toLowerCase().trim();
    const cleanUsername = (username || email.split('@')[0]).toLowerCase().trim();

    const existingUser = await User.findOne({
      $or: [{ email: cleanEmail }, { username: cleanUsername }]
    });

    if (existingUser) {
      const field = existingUser.email === cleanEmail ? 'E-mail' : 'Nome de usuário';
      const error = new Error(`${field} já cadastrado no sistema.`);
      error.statusCode = 409;
      throw error;
    }

    const assignedRole = role === 'creator' || isCreator ? 'creator' : 'user';
    const customId = generateId('usr');

    const newUser = new User({
      id: customId,
      name: name.trim(),
      username: cleanUsername,
      email: cleanEmail,
      password, // O hash é feito automaticamente pelo pre('save') do schema
      role: assignedRole,
      avatar: avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      bio: bio || '',
      location: location || '',
      verifiedCreator: assignedRole === 'creator'
    });

    await newUser.save();

    const payload = buildAuthPayload(newUser);
    const token = generateToken(payload);
    const refreshToken = generateRefreshToken(payload);

    return {
      user: newUser.toJSON(),
      token,
      refreshToken
    };
  },

  async login({ email, password }) {
    if (!email || !password) {
      const error = new Error('E-mail e senha são obrigatórios.');
      error.statusCode = 400;
      throw error;
    }

    const cleanEmail = email.toLowerCase().trim();
    const user = await User.findOne({
      $or: [{ email: cleanEmail }, { username: cleanEmail }]
    });

    if (!user) {
      const error = new Error('Credenciais inválidas. Usuário não encontrado.');
      error.statusCode = 401;
      throw error;
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      const error = new Error('Credenciais inválidas. Senha incorreta.');
      error.statusCode = 401;
      throw error;
    }

    if (user.isSuspended) {
      const error = new Error('Esta conta está suspensa. Entre em contato com a equipe Fio a Fio.');
      error.statusCode = 403;
      throw error;
    }

    const payload = buildAuthPayload(user);
    const token = generateToken(payload);
    const refreshToken = generateRefreshToken(payload);

    return {
      user: user.toJSON(),
      token,
      refreshToken
    };
  },

  async refresh({ refreshToken: bodyRefreshToken, bearerToken }) {
    let decoded = null;

    if (bodyRefreshToken) {
      decoded = verifyRefreshToken(bodyRefreshToken);
    } else if (bearerToken) {
      decoded = verifyRefreshToken(bearerToken) || verifyToken(bearerToken);
    }

    if (!decoded || !decoded.id) {
      const error = new Error('Token de renovação ausente, inválido ou expirado.');
      error.statusCode = 401;
      throw error;
    }

    const user = await findByIdOrCustomId(User, decoded.id);
    if (!user) {
      const error = new Error('Usuário associado ao token não encontrado.');
      error.statusCode = 401;
      throw error;
    }

    if (user.isSuspended) {
      const error = new Error('Esta conta está suspensa. Entre em contato com a equipe Fio a Fio.');
      error.statusCode = 403;
      throw error;
    }

    const payload = buildAuthPayload(user);
    const token = generateToken(payload);
    const refreshToken = generateRefreshToken(payload);

    return {
      user: user.toJSON(),
      token,
      refreshToken
    };
  }
};
