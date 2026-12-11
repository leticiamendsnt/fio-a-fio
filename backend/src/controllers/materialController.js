import { Material } from '../models/Material.js';
import { findByIdOrCustomId, generateId } from '../utils/helpers.js';

export const getMaterials = async (req, res, next) => {
  try {
    const { category, type, q } = req.query;
    const filter = {};

    if (category && category !== 'Todas') {
      filter.category = category;
    }

    if (type) {
      filter.type = type;
    }

    if (q) {
      filter.$or = [
        { title: { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } }
      ];
    }

    const materials = await Material.find(filter).sort({ createdAt: -1 }).exec();
    res.status(200).json(materials.map(m => m.toJSON()));
  } catch (error) {
    next(error);
  }
};

export const getMaterialById = async (req, res, next) => {
  try {
    const material = await findByIdOrCustomId(Material, req.params.id);
    if (!material) {
      return res.status(404).json({ error: 'Material não encontrado' });
    }
    res.status(200).json(material.toJSON());
  } catch (error) {
    next(error);
  }
};

export const createMaterial = async (req, res, next) => {
  try {
    const data = { ...req.body };
    const material = new Material({
      ...data,
      id: generateId('mat'),
      authorId: req.user.id,
      author: req.user.name
    });
    await material.save();
    res.status(201).json(material.toJSON());
  } catch (error) {
    next(error);
  }
};

export const updateMaterial = async (req, res, next) => {
  try {
    const material = await findByIdOrCustomId(Material, req.params.id);
    if (!material) {
      return res.status(404).json({ error: 'Material não encontrado' });
    }

    const isOwner = Boolean(material.authorId && material.authorId === req.user.id);
    if (!isOwner && req.user.role !== 'admin') {
      return res.status(403).json({
        error: 'Acesso negado',
        message: 'Você não tem permissão para alterar este material.'
      });
    }

    const { title, description, category, type, thumbnail, downloadUrl } = req.body;
    if (title !== undefined) material.title = title;
    if (description !== undefined) material.description = description;
    if (category !== undefined) material.category = category;
    if (type !== undefined) material.type = type;
    if (thumbnail !== undefined) material.thumbnail = thumbnail;
    if (downloadUrl !== undefined) material.downloadUrl = downloadUrl;

    await material.save();
    res.status(200).json(material.toJSON());
  } catch (error) {
    next(error);
  }
};

export const deleteMaterial = async (req, res, next) => {
  try {
    const material = await findByIdOrCustomId(Material, req.params.id);
    if (!material) {
      return res.status(404).json({ error: 'Material não encontrado' });
    }

    const isOwner = Boolean(material.authorId && material.authorId === req.user.id);
    if (!isOwner && req.user.role !== 'admin') {
      return res.status(403).json({
        error: 'Acesso negado',
        message: 'Você não tem permissão para excluir este material.'
      });
    }

    await material.deleteOne();
    res.status(200).json({ message: 'Material removido com sucesso', id: req.params.id });
  } catch (error) {
    next(error);
  }
};
