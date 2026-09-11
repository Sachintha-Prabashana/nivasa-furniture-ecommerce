import * as categoryService from '../services/category.service';
import type {
  Category,
  CreateCategoryData,
  UpdateCategoryData,
} from '../types/category.types';
import {
  categorySchema,
  type CategoryFormData,
} from '../validation/category.validation';

/**
 * Category Controller — Business logic layer between pages and Firebase services.
 * Handles data transformation, validation orchestration, and error wrapping.
 */

// ─── Get All Categories ──────────────────────────────────────
export async function getAllCategories(): Promise<Category[]> {
  try {
    return await categoryService.getAllCategoryDocs();
  } catch (error) {
    console.error('Failed to fetch categories:', error);
    throw new Error('Failed to load categories. Please try again.', { cause: error });
  }
}

// ─── Get Active Categories (for storefront) ──────────────────
export async function getActiveCategories(): Promise<Category[]> {
  try {
    return await categoryService.getActiveCategoryDocs();
  } catch (error) {
    console.error('Failed to fetch active categories:', error);
    throw new Error('Failed to load categories. Please try again.', { cause: error });
  }
}

// ─── Get Category By ID ──────────────────────────────────────
export async function getCategoryById(id: string): Promise<Category> {
  try {
    const category = await categoryService.getCategoryDoc(id);
    if (!category) {
      throw new Error('Category not found.');
    }
    return category;
  } catch (error) {
    if (error instanceof Error && error.message === 'Category not found.') {
      throw error;
    }
    console.error('Failed to fetch category:', error);
    throw new Error('Failed to load category. Please try again.', { cause: error });
  }
}

// ─── Create Category ─────────────────────────────────────────
export async function createCategory(
  formData: CategoryFormData
): Promise<string> {
  try {
    // Runtime schema validation at the controller endpoint level
    const validated = categorySchema.parse(formData);

    const data: CreateCategoryData = {
      name: validated.name.trim(),
      slug: validated.slug,
      imageUrl: validated.imageUrl ?? '',
      parentId: validated.parentId || null,
      isActive: validated.isActive,
      sortOrder: validated.sortOrder,
    };

    return await categoryService.createCategoryDoc(data);
  } catch (error) {
    console.error('Failed to create category:', error);
    throw new Error('Failed to create category. Please try again.', { cause: error });
  }
}

// ─── Update Category ─────────────────────────────────────────
export async function updateCategory(
  id: string,
  formData: Partial<CategoryFormData>
): Promise<void> {
  try {
    // Runtime partial schema validation at the controller endpoint level
    const validated = categorySchema.partial().parse(formData);

    const data: UpdateCategoryData = {};

    if (validated.name !== undefined) data.name = validated.name.trim();
    if (validated.slug !== undefined) data.slug = validated.slug;
    if (validated.imageUrl !== undefined) data.imageUrl = validated.imageUrl;
    if (validated.parentId !== undefined) data.parentId = validated.parentId || null;
    if (validated.isActive !== undefined) data.isActive = validated.isActive;
    if (validated.sortOrder !== undefined) data.sortOrder = validated.sortOrder;

    await categoryService.updateCategoryDoc(id, data);
  } catch (error) {
    console.error('Failed to update category:', error);
    throw new Error('Failed to update category. Please try again.', { cause: error });
  }
}

// ─── Delete Category ─────────────────────────────────────────
export async function deleteCategory(id: string): Promise<void> {
  try {
    await categoryService.deleteCategoryDoc(id);
  } catch (error) {
    console.error('Failed to delete category:', error);
    throw new Error('Failed to delete category. Please try again.', { cause: error });
  }
}

// ─── Toggle Category Status ──────────────────────────────────
export async function toggleCategoryStatus(
  id: string,
  currentStatus: boolean
): Promise<void> {
  try {
    await categoryService.updateCategoryDoc(id, { isActive: !currentStatus });
  } catch (error) {
    console.error('Failed to toggle category status:', error);
    throw new Error('Failed to update category status. Please try again.', { cause: error });
  }
}
