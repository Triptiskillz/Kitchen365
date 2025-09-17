import React, { useEffect, useState } from "react";
import { addProduct, updateProduct, getProductById } from "../api/productApi";

export default function AddProductModal({ isOpen, onClose, refresh, productId }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");

  const [errors, setErrors] = useState({
    name: "",
    price: "",
    description: "",
  });

  const isEdit = !!productId;

  useEffect(() => {
    if (isEdit && productId) {
      const loadProduct = async () => {
        try {
          const product = await getProductById(productId);
          setName(product.name);
          setPrice(product.price);
          setDescription(product.description || "");
        } catch (err) {
          console.error("Error loading product:", err);
        }
      };
      loadProduct();
    } else {
      setName("");
      setPrice("");
      setDescription("");
      setErrors({ name: "", price: "", description: "" });
    }
  }, [productId]);

  const validateName = (val) => {
    if (!val.trim()) return "Name is required";
    if (val.length < 3 || val.length > 50) return "Name must be 3–50 characters";
    return "";
  };

  const validatePrice = (val) => {
    if (!val) return "Price is required";
    if (isNaN(val)) return "Price must be a valid number";
    if (val < 0.01 || val > 10000) return "Price must be between 0.01 and 10000";
    return "";
  };

  const validateDescription = (val) => {
    if (val.length > 200) return "Description cannot exceed 200 characters";
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const nameError = validateName(name);
    const priceError = validatePrice(price);
    const descError = validateDescription(description);

    setErrors({ name: nameError, price: priceError, description: descError });

    if (nameError || priceError || descError) return;

    const productData = { name, price: parseFloat(price), description };

    try {
      if (isEdit) {
        await updateProduct(productId, productData);
      } else {
        await addProduct(productData);
        setName("");
        setPrice("");
        setDescription("");
      }
      onClose();
      refresh(); 
    } catch (err) {
      alert(err.message || "Something went wrong");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-lg w-96 shadow-lg">
        <h2 className="text-xl font-bold mb-4">{isEdit ? "Edit Product" : "Add Product"}</h2>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setErrors((prev) => ({ ...prev, name: validateName(e.target.value) }));
              }}
              className="w-full px-3 py-2 border rounded focus:ring focus:ring-blue-200"
            />
            {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name}</p>}
          </div>

          <div>
            <input
              type="number"
              placeholder="Price"
              value={price}
              onChange={(e) => {
                setPrice(e.target.value);
                setErrors((prev) => ({ ...prev, price: validatePrice(e.target.value) }));
              }}
              className="w-full px-3 py-2 border rounded focus:ring focus:ring-blue-200"
            />
            {errors.price && <p className="text-red-600 text-sm mt-1">{errors.price}</p>}
          </div>

          <div>
            <textarea
              placeholder="Description (optional, max 200 chars)"
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                setErrors((prev) => ({
                  ...prev,
                  description: validateDescription(e.target.value),
                }));
              }}
              className="w-full px-3 py-2 border rounded focus:ring focus:ring-blue-200"
              maxLength={200}
            />
            {errors.description && (
              <p className="text-red-600 text-sm mt-1">{errors.description}</p>
            )}
          </div>

          <div className="flex justify-end gap-2 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              {isEdit ? "Update" : "Add"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
