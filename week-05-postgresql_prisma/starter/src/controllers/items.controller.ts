import { Request, Response, NextFunction } from 'express';
import * as itemsService from '../services/items.service';
import { createItemSchema, updateItemSchema } from '../schemas/items.schema';

export async function getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.max(1, Number(req.query.limit) || 10);
    const result = await itemsService.listItems(page, limit);
    res.json({ status: 'success', ...result });
  } catch (err) {
    next(err);
  }
}

export async function getById(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      res.status(400).json({ status: 'error', message: 'ID inválido' });
      return;
    }
    const item = await itemsService.getItem(id);
    res.json({ status: 'success', data: item });
  } catch (err) {
    next(err);
  }
}

export async function create(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const validation = createItemSchema.safeParse(req.body);
    if (!validation.success) {
      const message = validation.error.issues.map((issue) => issue.message).join('; ');
      res.status(400).json({ status: 'error', message });
      return;
    }
    const item = await itemsService.createItem(validation.data);
    res.status(201).json({ status: 'success', data: item });
  } catch (err) {
    next(err);
  }
}

export async function update(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      res.status(400).json({ status: 'error', message: 'ID inválido' });
      return;
    }
    const validation = updateItemSchema.safeParse(req.body);
    if (!validation.success) {
      const message = validation.error.issues.map((issue) => issue.message).join('; ');
      res.status(400).json({ status: 'error', message });
      return;
    }
    const item = await itemsService.updateItem(id, validation.data);
    res.json({ status: 'success', data: item });
  } catch (err) {
    next(err);
  }
}

export async function remove(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      res.status(400).json({ status: 'error', message: 'ID inválido' });
      return;
    }
    await itemsService.deleteItem(id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
