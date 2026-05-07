// ============================================
// CONTROLLER — Interfaz HTTP
// ============================================

import { Request, Response, NextFunction } from 'express';
import * as service from '../services/units.service';
import { CreateUnitDto, UpdateUnitDto, ErrorResponse, SingleResponse } from '../types';

export async function getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    // Paso 1 — extraer page y limit de req.query (con fallbacks 1 y 10)
    const page = req.query.page ? parseInt(req.query.page as string, 10) : 1;
    const limit = req.query.limit ? parseInt(req.query.limit as string, 10) : 10;
    
    // Paso 2 — llamar service.findAll({ page, limit })
    const result = await service.findAll({ page, limit });
    
    // Paso 3 — res.json(result)
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
}

export async function getById(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    // Paso 1 — extraer id de req.params, parsearlo a número
    const id = parseInt(req.params.id as string, 10);
    if (isNaN(id)) {
      const error: ErrorResponse = { error: 'Bad Request', message: 'ID must be a number' };
      res.status(400).json(error);
      return;
    }

    // Paso 2 — llamar service.findById(id)
    const unit = await service.findById(id);
    
    // Paso 3 — si undefined → 404 ErrorResponse; si existe → { data: unit }
    if (!unit) {
      const error: ErrorResponse = { error: 'Not Found', message: `Unit ${id} not found` };
      res.status(404).json(error);
      return;
    }
    
    const response: SingleResponse<typeof unit> = { data: unit };
    res.status(200).json(response);
  } catch (err) {
    next(err);
  }
}

export async function create(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    // Paso 1 — extraer dto del req.body (tiparlo como CreateUnitDto)
    const dto: CreateUnitDto = req.body;
    
    // Paso 2 — llamar service.create(dto)
    const unit = await service.create(dto);
    
    // Paso 3 — res.status(201).json({ data: unit })
    const response: SingleResponse<typeof unit> = { data: unit };
    res.status(201).json(response);
  } catch (err) {
    next(err);
  }
}

export async function update(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    // Paso 1 — extraer id de params y dto del body (UpdateUnitDto)
    const id = parseInt(req.params.id as string, 10);
    if (isNaN(id)) {
      const error: ErrorResponse = { error: 'Bad Request', message: 'ID must be a number' };
      res.status(400).json(error);
      return;
    }
    const dto: UpdateUnitDto = req.body;
    
    // Paso 2 — llamar service.update(id, dto)
    const updated = await service.update(id, dto);
    
    // Paso 3 — si undefined → 404; si exitoso → { data: updated }
    if (!updated) {
      const error: ErrorResponse = { error: 'Not Found', message: `Unit ${id} not found` };
      res.status(404).json(error);
      return;
    }
    
    const response: SingleResponse<typeof updated> = { data: updated };
    res.status(200).json(response);
  } catch (err) {
    next(err);
  }
}

export async function remove(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    // Paso 1 — extraer id de params
    const id = parseInt(req.params.id as string, 10);
    if (isNaN(id)) {
      const error: ErrorResponse = { error: 'Bad Request', message: 'ID must be a number' };
      res.status(400).json(error);
      return;
    }
    
    // Paso 2 — llamar service.remove(id)
    const deleted = await service.remove(id);
    
    // Paso 3 — si false → 404; si true → res.status(204).send()
    if (!deleted) {
      const error: ErrorResponse = { error: 'Not Found', message: `Unit ${id} not found` };
      res.status(404).json(error);
      return;
    }
    
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
