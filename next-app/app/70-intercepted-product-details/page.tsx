import Link from "next/link";
import { products } from "./products";

export default function Page() {
  return (
    <main>
      <h1>Workshop furniture</h1>
      <ul>{products.map((product) => <li key={product.id}><Link href={"/70-intercepted-product-details/products/" + product.id}>{product.name}</Link></li>)}</ul>
    </main>
  );
}
