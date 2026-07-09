"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api, formatCurrency, Product } from "@/lib/api";

export default function ProductView({ slug }: { slug: string }) {
  const [product, setProduct] = useState<Product | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api<Product>(`/products/${slug}`).then(setProduct).catch((reason) => setError(reason.message));
  }, [slug]);

  if (error) {
    return (
      <div className="product-view-state">
        <h1>Frame not found</h1>
        <Link href="/all-product">Return to all eyewear</Link>
      </div>
    );
  }
  if (!product) return <div className="product-view-state">Loading frame...</div>;

  return (
    <section className="product-view">
      <div className="product-view-image">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.images?.[0] || "/assets/images/common/product-demo.png"}
          alt={product.name}
        />
      </div>
      <div className="product-view-copy">
        <Link href="/all-product">← All eyewear</Link>
        <p>{product.category?.name}</p>
        <h1>{product.name}</h1>
        <div className="product-view-price">
          <strong>{formatCurrency(product.price)}</strong>
          {product.compareAtPrice && <del>{formatCurrency(product.compareAtPrice)}</del>}
        </div>
        <p>{product.description || product.shortDescription}</p>
        <dl>
          <div><dt>Shape</dt><dd>{product.frameShape || "Classic"}</dd></div>
          <div><dt>Material</dt><dd>{product.frameMaterial || "Acetate"}</dd></div>
          <div><dt>Colours</dt><dd>{product.colors?.join(", ") || "Black"}</dd></div>
          <div><dt>Availability</dt><dd>{product.stock} in stock</dd></div>
        </dl>
        <button disabled={!product.stock}>
          {product.stock ? "Add to bag" : "Sold out"}
        </button>
        <small>SKU: {product.sku}</small>
      </div>
    </section>
  );
}
