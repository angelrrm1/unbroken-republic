import { getProducts } from "@/services/product.service";

export default async function ShopPage() {
  const products = await getProducts();

  return (
    <section className="section-container">

      <div className="text-center">

        <h1 className="font-kontanter text-[clamp(3rem,5vw,5rem)] text-black">
          SHOP
        </h1>

        <p className="font-space-mono mt-6 text-zinc-600">
          The uniform for those who earn it.
        </p>

      </div>

      <div className="mt-20 grid gap-12 md:grid-cols-2 lg:grid-cols-3">

        {products.map((product) => (
          <div key={product.id}>

            <img
              src={product.frontImage}
              alt={product.name}
              className="mx-auto w-full max-w-sm"
            />

            <h2 className="font-kontanter mt-10 text-3xl text-black">
              {product.name}
            </h2>

            <p className="mt-2 text-lg text-zinc-600">
              €{product.price}
            </p>

          </div>
        ))}

      </div>

    </section>
  );
}