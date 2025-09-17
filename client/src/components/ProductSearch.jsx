import React from "react";

export default function ProductSearch({ search, setSearch, loadProducts }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setSearch((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const filters = {
      name: search.name || undefined,
      description: search.description || undefined,
      minPrice: search.minPrice ? parseFloat(search.minPrice) : undefined,
      maxPrice: search.maxPrice ? parseFloat(search.maxPrice) : undefined,
    };
    loadProducts(filters);
  };

  const handleClear = () => {
    setSearch({ name: "", description: "", minPrice: "", maxPrice: "" });
    loadProducts();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-3"
    >
      <input
        type="text"
        name="name"
        placeholder="Search Name"
        value={search.name}
        onChange={handleChange}
        className="px-3 py-2 border rounded focus:ring focus:ring-blue-200"
      />
      <input
        type="text"
        name="description"
        placeholder="Search Description"
        value={search.description}
        onChange={handleChange}
        className="px-3 py-2 border rounded focus:ring focus:ring-blue-200"
      />
      <input
        type="number"
        name="minPrice"
        placeholder="Min Price"
        value={search.minPrice}
        onChange={handleChange}
        className="px-3 py-2 border rounded focus:ring focus:ring-blue-200"
      />
      <input
        type="number"
        name="maxPrice"
        placeholder="Max Price"
        value={search.maxPrice}
        onChange={handleChange}
        className="px-3 py-2 border rounded focus:ring focus:ring-blue-200"
      />
      <div className="flex gap-2 col-span-full">
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Search
        </button>
        <button
          type="button"
          onClick={handleClear}
          className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
        >
          Clear
        </button>
      </div>
    </form>
  );
}
