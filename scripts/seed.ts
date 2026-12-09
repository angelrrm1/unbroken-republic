import "dotenv/config";
import { db } from "../db";
import { products } from "../db/schema";

async function main() {
  await db.insert(products).values([
    {
      name: "BRIGHT TEE",
      slug: "bright-tee",
      description: "Built for those who earn it.",
      price: "34.99",
      stock: 10,

      frontImage: "/products/bright-tee-front.png",
      backImage: "/products/bright-tee-back.png",

      color: "White",
      composition: "100% Cotton",
      weight: "260 GSM",
      fit: "Oversized Fit",
      feel: "Heavyweight soft-touch fabric",
    },

    {
      name: "DIMNESS TEE",
      slug: "dimness-tee",
      description: "Forged through discipline.",
      price: "39.99",
      stock: 10,

      frontImage: "/products/dimness-tee-front.png",
      backImage: "/products/dimness-tee-back.png",

      color: "Black",
      composition: "100% Cotton",
      weight: "260 GSM",
      fit: "Oversized Fit",
      feel: "Heavyweight soft-touch fabric",
    },

    {
      name: "REPUBLIC DRAWERS",
      slug: "republic-drawers",
      description: "The uniform doesn't define you.",
      price: "39.99",
      stock: 10,

      frontImage: "/products/republic-drawers-front.png",
      backImage: "/products/republic-drawers-back.png",

      color: "Black",
      composition: "100% Cotton",
      weight: "320 GSM",
      fit: "Regular Fit",
      feel: "Premium heavyweight fabric",
    },
  ]);

  console.log("Products inserted");
}

main();