export const categoryNames = { kitchen: 'Кухня', home: 'Дом', electronics: 'Электроника' };

export function searchProducts(products, query) {
  const search = query.trim().toLowerCase().replaceAll('ё', 'е');
  return products.filter((product) => product.title.toLowerCase().replaceAll('ё', 'е').includes(search));
}

export function filterProductsByCategory(products, category) {
  if (category === 'all') {
    return products;
  }

  return products.filter((product) => product.category === category);
}

export function sortProducts(products, sortType) {
  const sortedProducts = [...products];

  if (sortType === 'price-asc') {
    return sortedProducts.sort((a, b) => a.price - b.price);
  }
  if (sortType === 'price-desc') {
    return sortedProducts.sort((a, b) => b.price - a.price);
  }
  if (sortType === 'title-asc') {
    return sortedProducts.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
  }

  return sortedProducts;
}

export function getPreparedProducts(products, query, category, sortType) {
  const matchingProducts = searchProducts(products, query);
  const filteredProducts = filterProductsByCategory(matchingProducts, category);
  return sortProducts(filteredProducts, sortType);
}
