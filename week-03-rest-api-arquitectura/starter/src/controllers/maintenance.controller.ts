import { Request, Response, NextFunction } from 'express';
import * as service from '../services/maintenance.service';
import { CreateMaintenanceDto, UpdateMaintenanceDto, ErrorResponse, SingleResponse } from '../types';

export async function getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const page = req.query.page ? parseInt(req.query.page as string, 10) : 1;
    const limit = req.query.limit ? parseInt(req.query.limit as string, 10) : 10;
    
    const result = await service.findAll({ page, limit });
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
}

export async function getById(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const id = parseInt(req.params.id as string, 10);
    if (isNaN(id)) {
      const error: ErrorResponse = { error: 'Bad Request', message: 'ID must be a number' };
      res.status(400).json(error);
      return;
    }

    const maintenance = await service.findById(id);
    if (!maintenance) {
      const error: ErrorResponse = { error: 'Not Found', message: `Maintenance ${id} not found` };
      res.status(404).json(error);
      return;
    }
    
    const response: SingleResponse<typeof maintenance> = { data: maintenance };
    res.status(200).json(response);
  } catch (err) {
    next(err);
  }
}

export async function create(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const dto: CreateMaintenanceDto = req.body;
    const maintenance = await service.create(dto);
    
    const response: SingleResponse<typeof maintenance> = { data: maintenance };
    res.status(201).json(response);
  } catch (err) {
    next(err);
  }
}

export async function update(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const id = parseInt(req.params.id as string, 10);
    if (isNaN(id)) {
      const error: ErrorResponse = { error: 'Bad Request', message: 'ID must be a number' };
      res.status(400).json(error);
      return;
    }
    const dto: UpdateMaintenanceDto = req.body;
    
    const updated = await service.update(id, dto);
    if (!updated) {
      const error: ErrorResponse = { error: 'Not Found', message: `Maintenance ${id} not found` };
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
    const id = parseInt(req.params.id as string, 10);
    if (isNaN(id)) {
      const error: ErrorResponse = { error: 'Bad Request', message: 'ID must be a number' };
      res.status(400).json(error);
      return;
    }
    
    const deleted = await service.remove(id);
    if (!deleted) {
      const error: ErrorResponse = { error: 'Not Found', message: `Maintenance ${id} not found` };
      res.status(404).json(error);
      return;
    }
    
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
