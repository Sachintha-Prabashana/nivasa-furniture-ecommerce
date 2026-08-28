import { seedAdmins } from './test/test.admin.seed';
import { seedCategories } from './test/test.category.seed';

export interface SeedResult {
  success: boolean;
  adminsSeeded: number;
  categoriesSeeded: number;
  errors: string[];
}

// ─── Run All Seeds ───────────────────────────────────────────
export async function runAllSeeds(): Promise<SeedResult> {
  console.log('🌱 Starting database seed...\n');

  const adminsResult = await seedAdmins();
  const categoriesResult = await seedCategories();

  const result: SeedResult = {
    success: adminsResult.errors.length === 0 && categoriesResult.errors.length === 0,
    adminsSeeded: adminsResult.seeded,
    categoriesSeeded: categoriesResult.seeded,
    errors: [...adminsResult.errors, ...categoriesResult.errors],
  };

  console.log('\n🌱 Seed complete!');
  console.log(`   Admins seeded: ${result.adminsSeeded}`);
  console.log(`   Categories seeded: ${result.categoriesSeeded}`);
  if (result.errors.length > 0) {
    console.log(`   Errors: ${result.errors.length}`);
  }

  return result;
}
