import React from "react";
import ProductCard from "./ProductCard";

export default function ProductGrid({ products, onEdit, onDelete }) {
  if (!products.length) return <p className="text-center mt-4">No products found.</p>;

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
