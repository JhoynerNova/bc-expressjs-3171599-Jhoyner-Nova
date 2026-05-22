// prisma/seed.ts — Datos iniciales del dominio
// Ejecutar con: pnpm dlx prisma db seed

import { prisma } from '../src/lib/prisma';

async function main(): Promise<void> {
  console.log('🌱 Iniciando seed...');

  await prisma.unit.deleteMany();
  await prisma.unitType.deleteMany();

  const apartmentType = await prisma.unitType.create({
    data: {
      name: 'Apartamento',
      description: 'Unidad residencial en el edificio',
    },
  });

  const commercialType = await prisma.unitType.create({
    data: {
      name: 'Local comercial',
      description: 'Espacio comercial en planta baja o mezzanine',
    },
  });

  const parkingType = await prisma.unitType.create({
    data: {
      name: 'Parqueadero',
      description: 'Espacio de parqueo asignado para vehículos',
    },
  });

  const units = await prisma.unit.createMany({
    data: [
      {
        code: 'A-101',
        floor: 1,
        area: 72.5,
        ownerName: 'Carlos González',
        isOccupied: true,
        monthlyFee: 850.0,
        notes: 'Familiar con mascotas pequeñas',
        typeId: apartmentType.id,
      },
      {
        code: 'A-202',
        floor: 2,
        area: 64.0,
        ownerName: 'Laura Ramírez',
        isOccupied: false,
        monthlyFee: 790.5,
        notes: 'Disponible para renta',
        typeId: apartmentType.id,
      },
      {
        code: 'C-01',
        floor: 0,
        area: 118.0,
        ownerName: 'Inversiones Nova S.A.S.',
        isOccupied: true,
        monthlyFee: 1800.0,
        notes: 'Local arrendado a cafetería',
        typeId: commercialType.id,
      },
      {
        code: 'P-1',
        floor: -1,
        area: 12.0,
        ownerName: 'Carolina Díaz',
        isOccupied: true,
        monthlyFee: 120.0,
        notes: 'Parqueadero junto a ascensor',
        typeId: parkingType.id,
      },
      {
        code: 'P-2',
        floor: -1,
        area: 11.8,
        ownerName: 'Andrés Morales',
        isOccupied: false,
        monthlyFee: 115.0,
        notes: 'Disponible',
        typeId: parkingType.id,
      },
    ],
  });

  console.log(`✅ ${units.count} unidades creadas`);
}

main()
  .catch((err: unknown) => {
    console.error('❌ Error en seed:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
