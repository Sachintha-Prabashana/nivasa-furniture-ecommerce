import { collection, getDocs } from 'firebase/firestore';
import { db, COLLECTIONS } from '../../services/firebase.config';
import { createCategoryDoc, updateCategoryDoc } from '../../services/category.service';
import { categoriesSeedData } from '../data/categories.seed';

export async function seedCategories(): Promise<{ seeded: number; errors: string[] }> {
  const errors: string[] = [];
  let seeded = 0;

  // Check if categories collection is empty
  const categoriesSnapshot = await getDocs(collection(db, COLLECTIONS.CATEGORIES));
  if (!categoriesSnapshot.empty) {
    console.log('ℹ️ Categories already exist in database. Resetting all parentId values to null...');
    for (const docSnap of categoriesSnapshot.docs) {
      try {
        await updateCategoryDoc(docSnap.id, { parentId: null });
      } catch (error) {
        const msg = `Failed to reset parentId for category ${docSnap.id}: ${error instanceof Error ? error.message : String(error)}`;
        errors.push(msg);
        console.error(`❌ ${msg}`);
      }
    }
    console.log('✅ Checked and reset all existing category parentId references to null.');
    return { seeded: 0, errors };
  }

  // Create all categories (parentId = null)
  for (const catData of categoriesSeedData) {
    try {
      const docId = await createCategoryDoc({
        ...catData,
        parentId: null,
      });

      seeded++;
      console.log(`✅ Seeded category: ${catData.name} (${docId})`);
    } catch (error) {
      const msg = `Failed to seed category ${catData.name}: ${error instanceof Error ? error.message : String(error)}`;
      errors.push(msg);
      console.error(`❌ ${msg}`);
    }
  }

  return { seeded, errors };
}
