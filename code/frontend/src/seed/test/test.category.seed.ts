import { collection, getDocs, writeBatch, doc, deleteDoc } from 'firebase/firestore';
import { db, COLLECTIONS } from '../../services/firebase.config';
import { createCategoryDoc, updateCategoryDoc } from '../../services/category.service';
import { categoriesSeedData } from '../data/categories.seed';

export async function seedCategories(): Promise<{ seeded: number; errors: string[] }> {
  const errors: string[] = [];
  let seeded = 0;

  // Clear existing categories
  const categoriesSnapshot = await getDocs(collection(db, COLLECTIONS.CATEGORIES));
  if (!categoriesSnapshot.empty) {
    console.log(`ℹ️ Found ${categoriesSnapshot.size} existing categories. Clearing them...`);
    for (const docSnap of categoriesSnapshot.docs) {
      const docRef = doc(db, COLLECTIONS.CATEGORIES, docSnap.id);
      await deleteDoc(docRef);
    }
    console.log('✅ Cleared old categories.');
  }

  const slugToIdMap: Record<string, string> = {};

  // PASS 1: Create all main categories (parentSlug === null)
  for (const catData of categoriesSeedData.filter(c => !c.parentSlug)) {
    try {
      const { parentSlug, ...rest } = catData;
      const docId = await createCategoryDoc({
        ...rest,
        parentId: null,
      });
      slugToIdMap[catData.slug] = docId;
      seeded++;
      console.log(`✅ Seeded main category: ${catData.name} (${docId})`);
    } catch (error) {
      const msg = `Failed to seed main category ${catData.name}: ${error instanceof Error ? error.message : String(error)}`;
      errors.push(msg);
      console.error(`❌ ${msg}`);
    }
  }

  // PASS 2: Create all subcategories
  for (const catData of categoriesSeedData.filter(c => c.parentSlug)) {
    try {
      const { parentSlug, ...rest } = catData;
      const parentId = slugToIdMap[parentSlug as string];
      
      if (!parentId) {
        throw new Error(`Parent category with slug '${parentSlug}' not found.`);
      }

      const docId = await createCategoryDoc({
        ...rest,
        parentId,
      });
      
      slugToIdMap[catData.slug] = docId;
      seeded++;
      console.log(`✅ Seeded subcategory: ${catData.name} (${docId})`);
    } catch (error) {
      const msg = `Failed to seed subcategory ${catData.name}: ${error instanceof Error ? error.message : String(error)}`;
      errors.push(msg);
      console.error(`❌ ${msg}`);
    }
  }

  return { seeded, errors };
}
