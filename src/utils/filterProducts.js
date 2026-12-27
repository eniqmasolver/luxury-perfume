export const getFragranceType = (product) =>
  product.size.replace(/^\s*\d+\s*ml\s*/i, '').trim();

export const getProductFilterOptions = (products) => ({
  types: [...new Set(products.map(getFragranceType).filter(Boolean))].sort(),
  notes: [...new Set(products.flatMap((product) => [
    ...product.notes.top,
    ...product.notes.heart,
    ...product.notes.base,
  ]))].sort((a, b) => a.localeCompare(b)),
  minPrice: Math.min(...products.map((product) => product.price)),
  maxPrice: Math.max(...products.map((product) => product.price)),
});

export function filterProducts(products, filters = {}) {
  const {
    category = 'All',
    query = '',
    minPrice = '',
    maxPrice = '',
    type = 'All',
    note = 'All',
    sort = 'featured',
  } = filters;
  let result = products.filter((product) => {
    if (category !== 'All' && product.gender !== category) return false;
    if (minPrice !== '' && product.price < Number(minPrice)) return false;
    if (maxPrice !== '' && product.price > Number(maxPrice)) return false;
    if (type !== 'All' && getFragranceType(product) !== type) return false;
    if (note !== 'All' && ![
      ...product.notes.top,
      ...product.notes.heart,
      ...product.notes.base,
    ].some((productNote) => productNote.toLowerCase() === note.toLowerCase())) return false;

    const q = query.trim().toLowerCase();
    if (q && ![
      product.name,
      product.tagline,
      product.longDesc,
      product.gender,
      product.size,
      ...product.notes.top,
      ...product.notes.heart,
      ...product.notes.base,
    ].join(' ').toLowerCase().includes(q)) return false;
    return true;
  });

  if (sort === 'low') result.sort((a, b) => a.price - b.price);
  if (sort === 'high') result.sort((a, b) => b.price - a.price);
  if (sort === 'rating') result.sort((a, b) => b.rating - a.rating);
  if (sort === 'new') result.sort((a, b) => Number(b.isNew) - Number(a.isNew));
  if (sort === 'featured') {
    result.sort((a, b) => Number(b.featured || b.bestSeller) - Number(a.featured || a.bestSeller));
  }
  return result;
}
