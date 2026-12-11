import { verifyToken } from '../utils/jwt.js';
import { User } from '../models/User.js';
import { findByIdOrCustomId } from '../utils/helpers.js';

const extractBearerToken = (req) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.split(' ')[1];
  }
  return null;
};

/**
 * Middleware para exigir autenticação exclusivamente via token JWT válido.
 */
export const requireAuth = async (req, res, next) => {
  try {
    const token = extractBearerToken(req);

    if (!token) {
      return res.status(401).json({
        error: 'Não autorizado',
        message: 'Token de autenticação ausente ou inválido.'
      });
    }

    const decoded = verifyToken(token);
    if (!decoded || !decoded.id) {
      return res.status(401).json({
        error: 'Não autorizado',
        message: 'Token de autenticação inválido ou expirado.'
      });
    }

    const user = await findByIdOrCustomId(User, decoded.id);
    if (!user) {
      return res.status(401).json({
        error: 'Não autorizado',
        message: 'Usuário associado ao token não encontrado.'
      });
    }

    if (user.isSuspended) {
      return res.status(403).json({
        error: 'Conta suspensa',
        message: 'Esta conta está suspensa. Entre em contato com a equipe Fio a Fio.'
      });
    }

    req.user = user;
    return next();
  } catch (error) {
    return next(error);
  }
};

/**
 * Middleware para anexar o usuário autenticado via JWT caso exista, sem bloquear visitantes.
 */
export const optionalAuth = async (req, res, next) => {
  try {
    const token = extractBearerToken(req);

    if (token) {
      const decoded = verifyToken(token);
      if (decoded && decoded.id) {
        const user = await findByIdOrCustomId(User, decoded.id);
        if (user && !user.isSuspended) {
          req.user = user;
        }
      }
    }

    return next();
  } catch (error) {
    return next();
  }
};

/**
 * Middleware para restringir acesso por papel de usuário (role).
 */
export const requireRole = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Não autorizado', message: 'Faça login para continuar.' });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        error: 'Acesso negado',
        message: `Esta operação requer privilégios de: ${roles.join(' ou ')}.`
      });
    }

    next();
  };
};
