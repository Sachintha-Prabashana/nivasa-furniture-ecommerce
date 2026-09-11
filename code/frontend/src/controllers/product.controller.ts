import * as productService from '../services/product.service';
import type { Product } from '../types/product.types';
import {
  productSchema,
  type ProductFormData,
} from '../validation/product.validation';

/**
 * Product Controller — Business logic layer between pages and Firebase services.
 * Handles data transformation, validation orchestration, and error wrapping.
 */

// ─── Get All Products ────────────────────────────────────────
export async function getAllProducts(): Promise<Product[]> {
  try {
    return await productService.getAllProductDocs();
  } catch (error) {
    console.error('Failed to fetch products:', error);
    throw new Error('Failed to load products. Please try again.', { cause: error });
  }
}

// ─── Get Product By ID ───────────────────────────────────────
export async function getProductById(id: string): Promise<Product> {
  try {
    const product = await productService.getProductDoc(id);
    if (!product) {
      throw new Error('Product not found.');
    }
    return product;
  } catch (error) {
    if (error instanceof Error && error.message === 'Product not found.') {
      throw error;
    }
    console.error('Failed to fetch product:', error);
    throw new Error('Failed to load product. Please try again.', { cause: error });
  }
}

// ─── Create Product ──────────────────────────────────────────
export async function createProduct(formData: ProductFormData): Promise<string> {
  try {
    // Runtime schema validation at the controller endpoint level
    const validated = productSchema.parse(formData);

    const data: Omit<Product, 'id' | 'createdAt' | 'updatedAt'> = {
      name: validated.name.trim(),
      itemCode: validated.itemCode.trim().toUpperCase(),
      description: validated.description?.trim() ?? '',
      categoryId: validated.categoryId,
      price: validated.price,
      stockCount: validated.stockCount,
      isActive: validated.isActive,
      isNewArrival: validated.isNewArrival,
      isFav: validated.isFav,
      images: validated.images || [],
    };

    return await productService.createProductDoc(data);
  } catch (error) {
    console.error('Failed to create product:', error);
    throw new Error('Failed to create product. Please try again.', { cause: error });
  }
}

// ─── Update Product ──────────────────────────────────────────
export async function updateProduct(
  id: string,
  formData: Partial<ProductFormData>
): Promise<void> {
  try {
    // Runtime partial schema validation at the controller endpoint level
    const validated = productSchema.partial().parse(formData);

    const data: Partial<Omit<Product, 'id' | 'createdAt' | 'updatedAt'>> = {};

    if (validated.name !== undefined) data.name = validated.name.trim();
    if (validated.itemCode !== undefined) data.itemCode = validated.itemCode.trim().toUpperCase();
    if (validated.description !== undefined) data.description = validated.description.trim();
    if (validated.categoryId !== undefined) data.categoryId = validated.categoryId;
    if (validated.price !== undefined) data.price = validated.price;
    if (validated.stockCount !== undefined) data.stockCount = validated.stockCount;
    if (validated.isActive !== undefined) data.isActive = validated.isActive;
    if (validated.isNewArrival !== undefined) data.isNewArrival = validated.isNewArrival;
    if (validated.isFav !== undefined) data.isFav = validated.isFav;
    if (validated.images !== undefined) data.images = validated.images;

    await productService.updateProductDoc(id, data);
  } catch (error) {
    console.error('Failed to update product:', error);
    throw new Error('Failed to update product. Please try again.', { cause: error });
  }
}

// ─── Delete Product ──────────────────────────────────────────
export async function deleteProduct(id: string): Promise<void> {
  try {
    await productService.deleteProductDoc(id);
  } catch (error) {
    console.error('Failed to delete product:', error);
    throw new Error('Failed to delete product. Please try again.', { cause: error });
  }
}
