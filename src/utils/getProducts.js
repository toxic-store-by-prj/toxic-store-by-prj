export function getProducts() {

  const savedProducts = localStorage.getItem("products");


  return savedProducts
    ? JSON.parse(savedProducts)
    : [];

}