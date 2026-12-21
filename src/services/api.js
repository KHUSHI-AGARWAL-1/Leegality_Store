const BASE_URL="https://dummyjson.com";

export const getProducts=async()=>{
  const response = await fetch(`${BASE_URL}/products?limit=0`);
    if (!response.ok) {
    throw new Error("Failed to fetch products");
  }
  const data= await response.json();
  return data.products;
}

export const getCategories=async()=>{
  const response = await fetch(`${BASE_URL}/products/categories`);
    if (!response.ok) {
    throw new Error("Failed to fetch categories");
  }
  const data= await response.json();
  return data;
}

export const getProductsbyId=async(id)=>{
  const response = await fetch( `${BASE_URL}/products/${id}`);
    if (!response.ok) {
    throw new Error("Failed to fetch product detail");
  }
  const data= await response.json();
  return data;
}
