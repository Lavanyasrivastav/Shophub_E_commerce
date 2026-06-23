import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import api from "../../services/api";
import toast from "react-hot-toast";
import { ArrowLeft, Save, Eye } from "lucide-react";

const CATEGORIES = ["Electronics", "Accessories", "Clothing", "Books", "Home & Garden", "Sports"];

const AdminProductForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [product, setProduct] = useState({
    name: "",
    price: "",
    stock: "",
    category: "Electronics",
    image: "",
    description: "",
    rating: "",
    numReviews: "",
  });
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEdit);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (isEdit) {
      api.get(`/products/${id}`)
        .then(({ data }) => setProduct({ ...data, price: String(data.price), stock: String(data.stock) }))
        .catch(() => toast.error("Failed to load product"))
        .finally(() => setFetching(false));
    }
  }, [id, isEdit]);

  const handleChange = (key, value) => {
    setProduct(prev => ({ ...prev, [key]: value }));
    if (key === "image") setImgError(false);
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    if (!product.name || !product.price || !product.stock || !product.category || !product.image || !product.description) {
      toast.error("Please fill in all required fields");
      return;
    }
    setLoading(true);
    try {
      const payload = {
        ...product,
        price: Number(product.price),
        stock: Number(product.stock),
        rating: Number(product.rating) || 0,
        numReviews: Number(product.numReviews) || 0,
      };
      if (isEdit) {
        await api.put(`/products/${id}`, payload);
        toast.success("Product updated successfully!");
      } else {
        await api.post("/products", payload);
        toast.success("Product created successfully!");
      }
      navigate("/admin/products");
    } catch {
      toast.error("Failed to save product");
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <Link to="/admin/products" className="text-gray-500 hover:text-gray-700 transition">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
          {isEdit ? "Edit Product" : "Add New Product"}
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form */}
        <form onSubmit={submitHandler} className="lg:col-span-2 space-y-5">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
            <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-4">Product Information</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Product Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={product.name}
                  onChange={e => handleChange("name", e.target.value)}
                  placeholder="e.g. Sony WH-1000XM5 Headphones"
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white dark:border-gray-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={product.description}
                  onChange={e => handleChange("description", e.target.value)}
                  rows={3}
                  placeholder="Describe the product..."
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white dark:border-gray-600 resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Price (₹) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    value={product.price}
                    onChange={e => handleChange("price", e.target.value)}
                    placeholder="e.g. 24999"
                    min="0"
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white dark:border-gray-600"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Stock Quantity <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    value={product.stock}
                    onChange={e => handleChange("stock", e.target.value)}
                    placeholder="e.g. 50"
                    min="0"
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white dark:border-gray-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Category <span className="text-red-500">*</span>
                </label>
                <select
                  value={product.category}
                  onChange={e => handleChange("category", e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white dark:border-gray-600"
                >
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Image URL <span className="text-red-500">*</span>
                </label>
                <input
                  type="url"
                  value={product.image}
                  onChange={e => handleChange("image", e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white dark:border-gray-600"
                />
                <p className="text-xs text-gray-400 mt-1">Use a direct image URL (Unsplash, Cloudinary, etc.)</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Initial Rating</label>
                  <input
                    type="number"
                    value={product.rating}
                    onChange={e => handleChange("rating", e.target.value)}
                    placeholder="0–5"
                    min="0" max="5" step="0.1"
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white dark:border-gray-600"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">No. of Reviews</label>
                  <input
                    type="number"
                    value={product.numReviews}
                    onChange={e => handleChange("numReviews", e.target.value)}
                    placeholder="0"
                    min="0"
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white dark:border-gray-600"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={loading}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-semibold transition disabled:opacity-60"
            >
              <Save className="w-4 h-4" />
              {loading ? "Saving..." : isEdit ? "Update Product" : "Create Product"}
            </button>
            <Link
              to="/admin/products"
              className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-2.5 rounded-lg font-semibold transition"
            >
              Cancel
            </Link>
          </div>
        </form>

        {/* Live Preview */}
        <div className="space-y-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
            <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-3 flex items-center gap-2">
              <Eye className="w-4 h-4" /> Live Preview
            </h2>
            <div className="rounded-lg overflow-hidden border dark:border-gray-700">
              <div className="bg-gray-50 dark:bg-gray-700 p-4">
                {product.image && !imgError ? (
                  <img
                    src={product.image}
                    alt="preview"
                    className="w-full h-40 object-cover rounded"
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <div className="w-full h-40 bg-gray-200 dark:bg-gray-600 rounded flex items-center justify-center text-gray-400 text-sm">
                    {imgError ? "Invalid image URL" : "Image preview"}
                  </div>
                )}
              </div>
              <div className="p-4">
                <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full">
                  {product.category || "Category"}
                </span>
                <p className="mt-2 font-semibold text-gray-800 dark:text-white text-sm leading-tight">
                  {product.name || "Product name"}
                </p>
                <p className="mt-1 text-blue-600 font-bold text-lg">
                  {product.price ? `₹${Number(product.price).toLocaleString()}` : "₹0"}
                </p>
                <div className="mt-2 flex items-center gap-2">
                  <span className="text-xs text-yellow-500">★ {product.rating || "0.0"}</span>
                  <span className={`text-xs px-1.5 py-0.5 rounded ${Number(product.stock) > 0 ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                    {Number(product.stock) > 0 ? `${product.stock} in stock` : "Out of stock"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminProductForm;
