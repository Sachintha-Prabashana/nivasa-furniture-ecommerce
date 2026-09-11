import { seedAdmins } from './test/test.admin.seed';
import { seedCategories } from './test/test.category.seed';
import { seedProducts } from './test/test.product.seed';

export interface SeedResult {
  success: boolean;
  adminsSeeded: number;
  categoriesSeeded: number;
  productsSeeded: number;
  errors: string[];
}

// ─── Run All Seeds ───────────────────────────────────────────
export async function runAllSeeds(): Promise<SeedResult> {
  console.log('🌱 Starting database seed...\n');

  const adminsResult = await seedAdmins();
  const categoriesResult = await seedCategories();
  const productsResult = await seedProducts();

  const result: SeedResult = {
    success:
      adminsResult.errors.length === 0 &&
      categoriesResult.errors.length === 0 &&
      productsResult.errors.length === 0,
    adminsSeeded: adminsResult.seeded,
    categoriesSeeded: categoriesResult.seeded,
    productsSeeded: productsResult.seeded,
    errors: [
      ...adminsResult.errors,
      ...categoriesResult.errors,
      ...productsResult.errors,
    ],
  };

  console.log('\n🌱 Seed complete!');
  console.log(`   Admins seeded: ${result.adminsSeeded}`);
  console.log(`   Categories seeded: ${result.categoriesSeeded}`);
  console.log(`   Products seeded: ${result.productsSeeded}`);
  if (result.errors.length > 0) {
    console.log(`   Errors: ${result.errors.length}`);
  }

  return result;
}
