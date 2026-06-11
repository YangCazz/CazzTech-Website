import { getCollection, type CollectionEntry } from 'astro:content';

export async function getSolutionsForProduct(productSlug: string): Promise<CollectionEntry<'solutions'>[]> {
  const all = await getCollection('solutions');
  return all.filter(s => s.data.products.includes(productSlug));
}

export async function getProductsForSolution(solutionSlug: string): Promise<string[]> {
  const all = await getCollection('solutions');
  const found = all.find(s => s.id === solutionSlug || s.id.endsWith('/' + solutionSlug));
  return found?.data.products ?? [];
}
