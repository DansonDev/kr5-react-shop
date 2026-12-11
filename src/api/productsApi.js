const productsUrl = import.meta.env.BASE_URL + 'products.json';

async function requestJson(url, options = {}) {
  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error('Ошибка HTTP: ' + response.status);
  }

  return response.json();
}

export async function getProducts(options = {}) {
  const products = await requestJson(productsUrl, options);
  if (!Array.isArray(products)) {
    throw new Error('В ответе нет списка товаров.');
  }

  return products;
}

export async function getProductById(productId, options = {}) {
  const products = await getProducts(options);
  const id = /^\d+$/.test(productId) ? Number(productId) : 0;
  return products.find((product) => product.id === id) || null;
}
