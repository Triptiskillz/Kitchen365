import React, { useEffect, useState } from "react";
import { getProducts, deleteProduct } from "../api/productApi";
import Modal from "../components/Modal";
import AddProductModal from "../components/AddProductModal";
import ProductGrid from "../components/ProductGrid";
import ProductSearch from "../components/ProductSearch";

export default function MainPage() {
  const [products, setProducts] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [productToEdit, setProductToEdit] = useState(null);
  const [modalType, setModalType] = useState(""); 
  const [selectedProductId, setSelectedProductId] = useState(null);

  const [search, setSearch] = useState({
    name: "",
    description: "",
    minPrice: "",
    maxPrice: "",
  });

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async (filters = {}) => {
    try {
      const data = await getProducts(filters);
      setProducts(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddClick = () => {
    const token = localStorage.getItem("token");
    if (!token) setModalType("login");
    else {
      setProductToEdit(null);
      setModalType("add");
    }
    setModalOpen(true);
  };

  const handleEditClick = (id) => {
    const token = localStorage.getItem("token");
    if (!token) setModalType("login");
    else {
      setProductToEdit(id);
      setModalType("add");
    }
    setModalOpen(true);
  };

  const handleDeleteClick = (id) => {
    const token = localStorage.getItem("token");
    setSelectedProductId(id);

    if (!token) setModalType("login");
    else setModalType("delete");

    setModalOpen(true);
  };

  const confirmDelete = async () => {
    try {
      await deleteProduct(selectedProductId);
      loadProducts(search);
    } catch (err) {
      console.error(err);
    } finally {
      setModalOpen(false);
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Product List</h1>
        <button
          className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 shadow"
          onClick={handleAddClick}
        >
          Add
        </button>
      </div>

      <ProductSearch
        search={search}
        setSearch={setSearch}
        loadProducts={loadProducts}
      />

      <ProductGrid
        products={products}
        onEdit={handleEditClick}
        onDelete={handleDeleteClick}
      />

      <AddProductModal
        isOpen={modalOpen && modalType === "add"}
        onClose={() => setModalOpen(false)}
        refresh={() => loadProducts(search)}
        productId={productToEdit}
      />

      <Modal
        isOpen={modalOpen && modalType === "login"}
        title="Login Required"
        message="You must be logged in to perform this action."
        onClose={() => setModalOpen(false)}
        onConfirm={() => (window.location.href = "/login")}
        confirmText="Login"
        showConfirm
      />

      <Modal
        isOpen={modalOpen && modalType === "delete"}
        title="Confirm Delete"
        message="Are you sure you want to delete this product? This action cannot be undone."
        onClose={() => setModalOpen(false)}
        onConfirm={confirmDelete}
        confirmText="Delete"
        showConfirm
      />
    </div>
  );
}
