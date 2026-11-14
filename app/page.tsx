import { getProducts } from "@/services/product.service";


export default async function Home() {
  const products = await getProducts();

  return (
    <main className="p-8">
      <h1 className="text-4xl font-bold mb-6">
        Mi Ecommerce
      </h1>

      <h2 className="text-xl mb-4">
        Productos encontrados: {products.length}
      </h2>

      <pre>
        {JSON.stringify(products, null, 2)}
      </pre>
    </main>
  );
}