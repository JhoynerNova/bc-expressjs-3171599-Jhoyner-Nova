import { prisma } from '../lib/prisma';
import { Prisma } from '@prisma/client';
import { AppError } from '../errors/AppError';
import type { CreateItemDto, UpdateItemDto } from '../schemas/items.schema';

export async function findAll(page: number, limit: number) {
  const [data, total] = await Promise.all([
    prisma.unit.findMany({
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: 'desc' },
      include: { type: true },
    }),
    prisma.unit.count(),
  ]);

  return { data, total, page, limit };
}

export async function findById(id: number) {
  return prisma.unit.findUnique({
    where: { id },
    include: { type: true },
  });
}

export async function create(data: CreateItemDto) {
  try {
    return await prisma.unit.create({
      data,
      include: { type: true },
    });
  } catch (err: unknown) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2002') {
      throw new AppError(409, 'Ya existe una unidad con ese valor único');
    }
    throw err;
  }
}

export async function update(id: number, data: UpdateItemDto) {
  try {
    return await prisma.unit.update({
      where: { id },
      data,
      include: { type: true },
    });
  } catch (err: unknown) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2025') {
      throw new AppError(404, 'Unidad no encontrada');
    }
    throw err;
  }
}

export async function remove(id: number) {
  try {
    await prisma.unit.delete({ where: { id } });
  } catch (err: unknown) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2025') {
      throw new AppError(404, 'Unidad no encontrada');
    }
    throw err;
  }
}
