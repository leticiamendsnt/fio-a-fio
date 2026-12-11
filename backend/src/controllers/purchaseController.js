import { Purchase } from '../models/Purchase.js';
import { salesService } from '../services/salesService.js';
import { findByIdOrCustomId } from '../utils/helpers.js';

export const getPurchases = async (req, res, next) => {
  try {
    const isAdmin = req.user.role === 'admin';
    const filter = isAdmin && req.query.userId
      ? { userId: req.query.userId }
      : isAdmin
        ? {}
        : { userId: req.user.id };

    const purchases = await Purchase.find(filter).sort({ createdAt: -1 }).exec();
    res.status(200).json(purchases.map(p => p.toJSON()));
  } catch (error) {
    next(error);
  }
};

export const getPurchaseById = async (req, res, next) => {
  try {
    const purchase = await findByIdOrCustomId(Purchase, req.params.id);
    if (!purchase) {
      return res.status(404).json({ error: 'Compra não encontrada' });
    }

    if (purchase.userId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        error: 'Acesso negado',
        message: 'Você não tem permissão para acessar a compra de outro usuário.'
      });
    }

    res.status(200).json(purchase.toJSON());
  } catch (error) {
    next(error);
  }
};

export const createPurchase = async (req, res, next) => {
  try {
    const { lessonId, amount, paymentMethod } = req.body;
    const finalUserId = req.user.id;

    const result = await salesService.processPurchase({
      userId: finalUserId,
      lessonId,
      amount,
      paymentMethod
    });

    res.status(201).json(result.purchase);
  } catch (error) {
    next(error);
  }
};

export const updatePurchase = async (req, res, next) => {
  try {
    const purchase = await findByIdOrCustomId(Purchase, req.params.id);
    if (!purchase) {
      return res.status(404).json({ error: 'Compra não encontrada' });
    }

    if (purchase.userId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        error: 'Acesso negado',
        message: 'Você não tem permissão para alterar a compra de outro usuário.'
      });
    }

    const { lessonProgressPercent, status, cancelledAt } = req.body;
    if (lessonProgressPercent !== undefined) purchase.lessonProgressPercent = lessonProgressPercent;
    if (status !== undefined) purchase.status = status;
    if (cancelledAt !== undefined) purchase.cancelledAt = cancelledAt;

    await purchase.save();
    res.status(200).json(purchase.toJSON());
  } catch (error) {
    next(error);
  }
};

export const deletePurchase = async (req, res, next) => {
  try {
    const purchase = await findByIdOrCustomId(Purchase, req.params.id);
    if (!purchase) {
      return res.status(404).json({ error: 'Compra não encontrada' });
    }

    if (purchase.userId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        error: 'Acesso negado',
        message: 'Você não tem permissão para cancelar ou excluir a compra de outro usuário.'
      });
    }

    await purchase.deleteOne();
    res.status(200).json({ message: 'Compra cancelada/removida com sucesso', id: req.params.id });
  } catch (error) {
    next(error);
  }
};
