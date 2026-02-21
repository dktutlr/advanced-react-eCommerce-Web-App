import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/cartSlice";

import {
  fetchCategories,
  fetchProducts,
  fetchProductsByCategory,
} from "../api/fakestore";

import ProductImage from "./ProductImage";

export default function Home() {
  const dispatch = useDispatch();
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categoriesQuery = useQuery({
    queryKey: ["categories"],
    queryFn: fetchCategories,
  });

  const productsQuery = useQuery({
    queryKey: ["products", selectedCategory],
    queryFn: () =>
      selectedCategory === "all"
        ? fetchProducts()
        : fetchProductsByCategory(selectedCategory),
  });

  if (categoriesQuery.isLoading || productsQuery.isLoading) return <p>Loading...</p>;
  if (categoriesQuery.isError) return <p>Error loading categories</p>;
  if (productsQuery.isError) return <p>Error loading products</p>;

  const categories = categoriesQuery.data;
  const products = productsQuery.data;

  return (
    <div style={{ padding: 16 }}>
      <h1>FakeStore Products</h1>

      <div style={{ marginBottom: 16 }}>
        <label>
          Category:{" "}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="all">All</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div style={{ display: "grid", gap: 12 }}>
        {products.map((p) => (
          <div
            key={p.id}
            style={{
              border: "1px solid #ddd",
              padding: 12,
              borderRadius: 8,
              display: "flex",
              gap: 12,
            }}
          >
            <ProductImage
              src={p.image}
              alt={p.title}
              style={{ width: 120, height: 120, objectFit: "contain" }}
            />

            <div style={{ flex: 1 }}>
              <h3 style={{ marginTop: 0 }}>{p.title}</h3>
              <p><b>Price:</b> ${p.price}</p>
              <p><b>Category:</b> {p.category}</p>
              <p style={{ fontSize: 13 }}><b>Description:</b> {p.description}</p>
              <p>
                <b>Rate:</b> {p.rating?.rate ?? "N/A"} ({p.rating?.count ?? 0})
              </p>

              <button onClick={() => dispatch(addToCart(p))}>
                Add to cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}