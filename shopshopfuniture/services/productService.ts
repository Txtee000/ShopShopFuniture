export async function getProducts(){
    const response = await fetch("/api/products?limit=10");

    if (!response.ok) {
        const error = await response.json().catch(() => null);
        console.error("Failed to fetch products:", error);
        return [];
    }

    const data = await response.json();
    return data.products;
}


// export async function getVariantProducts(productId: string){
//     const response = await fetch(`/api/products/${productId}/variants`);

//     if (!response.ok) {
//         const error = await response.json().catch(() => null);
//         console.error("Failed to fetch variant products:", error);
//         return [];
//     }
//     const data = await response.json();
//     return data.variants;
// }

// services/productService.ts

export async function getTopSellingProducts() {
  const response = await fetch("/api/products/top_selling");

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    console.error("Failed to fetch best selling products:", error);
    return [];
  }

  const data = await response.json();
  return data.products;
}
