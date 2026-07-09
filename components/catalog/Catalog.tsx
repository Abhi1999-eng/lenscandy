"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { api, Category, Collection, formatCurrency, Product } from "@/lib/api";

export default function Catalog() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [collections, setCollections] = useState<Collection[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [collection, setCollection] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([
      api<{ items: Product[] }>("/products?limit=100"),
      api<Category[]>("/categories"),
      api<Collection[]>("/collections"),
    ])
      .then(([productData, categoryData, collectionData]) => {
        setProducts(productData.items);
        setCategories(categoryData);
        setCollections(collectionData);
      })
      .catch((reason) => setError(reason.message))
      .finally(() => setLoading(false));
  }, []);

  const visibleProducts = useMemo(
    () =>
      products.filter(
        (product) =>
          (!search ||
            `${product.name} ${product.frameShape}`
              .toLowerCase()
              .includes(search.toLowerCase())) &&
          (!category || product.category?._id === category) &&
          (!collection ||
            product.collections?.some((item) => item._id === collection)),
      ),
    [products, search, category, collection],
  );

  return (
    <div className="catalog-page">
      <section className="catalog-hero">
        <div>
          <p className="catalog-kicker">Designed for how you see the world</p>
          <h1>Find your everyday frame</h1>
          <p>
            Optical, sun and screen-ready eyewear with clear pricing and an
            easy fit.
          </p>
        </div>
      </section>

      <section className="catalog-shell">
        <aside className="catalog-filters">
          <label>
            Search
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Frame name or shape"
            />
          </label>
          <label>
            Category
            <select value={category} onChange={(event) => setCategory(event.target.value)}>
              <option value="">All categories</option>
              {categories.map((item) => (
                <option key={item._id} value={item._id}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Collection
            <select
              value={collection}
              onChange={(event) => setCollection(event.target.value)}
            >
              <option value="">All collections</option>
              {collections.map((item) => (
                <option key={item._id} value={item._id}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>
          <button
            className="catalog-clear"
            onClick={() => {
              setSearch("");
              setCategory("");
              setCollection("");
            }}
          >
            Clear filters
          </button>
        </aside>

        <div className="catalog-results">
          <div className="catalog-result-heading">
            <h2>All eyewear</h2>
            <span>{visibleProducts.length} frames</span>
          </div>
          {loading && <p className="catalog-state">Loading collection...</p>}
          {error && (
            <p className="catalog-state catalog-error">
              Backend is unavailable. Start the project with <code>npm run dev</code>.
            </p>
          )}
          {!loading && !error && !visibleProducts.length && (
            <p className="catalog-state">No frames match these filters.</p>
          )}
          <div className="catalog-grid">
            {visibleProducts.map((product) => (
              <article className="catalog-card" key={product._id}>
                <Link href={`/products/${product.slug}`} className="catalog-image">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={product.images?.[0] || "/assets/images/common/product-demo.png"}
                    alt={product.name}
                  />
                  {product.featured && <span>Featured</span>}
                </Link>
                <div className="catalog-card-body">
                  <p>{product.category?.name || "Eyewear"}</p>
                  <Link href={`/products/${product.slug}`}>{product.name}</Link>
                  <div>
                    <strong>{formatCurrency(product.price)}</strong>
                    {product.compareAtPrice && (
                      <del>{formatCurrency(product.compareAtPrice)}</del>
                    )}
                  </div>
                  <small>
                    {product.frameShape} · {product.stock > 0 ? "In stock" : "Sold out"}
                  </small>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
