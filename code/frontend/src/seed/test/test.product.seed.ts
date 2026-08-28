import { collection, getDocs, doc, deleteDoc } from 'firebase/firestore';
import { db, COLLECTIONS } from '../../services/firebase.config';
import { createProductDoc } from '../../services/product.service';
import { productsSeedData } from '../data/products.seed';

export async function seedProducts(): Promise<{ seeded: number; errors: string[] }> {
  const errors: string[] = [];
  let seeded = 0;

  // Clear existing products
  const productsSnapshot = await getDocs(collection(db, COLLECTIONS.PRODUCTS));
  if (!productsSnapshot.empty) {
    console.log(`ℹ️ Found ${productsSnapshot.size} existing products. Clearing them...`);
    for (const docSnap of productsSnapshot.docs) {
      const docRef = doc(db, COLLECTIONS.PRODUCTS, docSnap.id);
      await deleteDoc(docRef);
    }
    console.log('✅ Cleared old products.');
  }

  // Fetch all categories to map category slugs to document IDs
  const categoriesSnapshot = await getDocs(collection(db, COLLECTIONS.CATEGORIES));
  const slugToId: Record<string, string> = {};
  categoriesSnapshot.docs.forEach((docSnap) => {
    const data = docSnap.data();
    if (data.slug) {
      slugToId[data.slug] = docSnap.id;
    }
  });

  // Seed all products
  for (const prodData of productsSeedData) {
    try {
      const categoryId = slugToId[prodData.categorySlug];
      if (!categoryId) {
        throw new Error(`Category slug "${prodData.categorySlug}" not found in database.`);
      }

      // Prepare firestore data
      const { categorySlug: _categorySlug, ...rest } = prodData;
      const docId = await createProductDoc({
        ...rest,
        categoryId,
      });

      seeded++;
      console.log(`✅ Seeded product: ${prodData.name} (${docId})`);
    } catch (error) {
      const msg = `Failed to seed product ${prodData.name}: ${error instanceof Error ? error.message : String(error)}`;
      errors.push(msg);
      console.error(`❌ ${msg}`);
    }
  }

  return { seeded, errors };
}
