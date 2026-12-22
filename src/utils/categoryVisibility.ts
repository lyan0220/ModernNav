import type { Category } from "../types";

export function filterPublicCategories(categories: Category[]): Category[] {
  return categories
    .filter((category) => !category.isPrivate)
    .map((category) => ({
      ...category,
      subCategories: category.subCategories.filter((subCategory) => !subCategory.isPrivate),
    }));
}
