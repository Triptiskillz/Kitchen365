import React from "react";
import { TrashIcon, PencilIcon } from "@heroicons/react/24/solid";

export default function ProductCard({ product, onEdit, onDelete }) {
  return (
    <div className="p-5 bg-white border rounded-xl shadow hover:shadow-lg transition flex flex-col justify-between">
      <div className="mb-4">
        <h2 className="text-xl font-semibold text-gray-800 break-words">
          {product.name}
        </h2>
        <p className="text-gray-600 mt-1">${product.price}</p>
        {product.description && (
          <p className="text-sm text-gray-500 mt-2 break-words whitespace-pre-wrap">
            {product.description}
          </p>
        )}
      </div>

      <div className="flex justify-end gap-2 mt-auto">
        <button
          onClick={() => onEdit(product.id)}
          className="flex items-center gap-1 px-3 py-1.5 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 shadow"
        >
          <PencilIcon className="h-4 w-4" /> 
        </button>

        <button
          onClick={() => onDelete(product.id)}
          className="flex items-center gap-1 px-3 py-1.5 bg-red-600 text-white rounded-lg hover:bg-red-700 shadow"
        >
          <TrashIcon className="h-4 w-4" /> 
        </button>
      </div>
    </div>
  );
}
