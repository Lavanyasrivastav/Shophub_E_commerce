import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../services/api";
import toast from "react-hot-toast";

const AdminProductForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    name: "",
    price: "",
    stock: "",
    category: "",
    image: "",
    description: ""
  });

  useEffect(() => {
    if (id) {
      api.get(`/products/${id}`).then(({ data }) => setProduct(data));
    }
  }, [id]);

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      if (id) {
        await api.put(`/products/${id}`, product);
        toast.success("Product updated");
      } else {
        await api.post("/products", product);
        toast.success("Product created");
      }
      navigate("/admin/products");
    } catch {
      toast.error("Failed to save product");
    }
  };

  return (
    <form onSubmit={submitHandler} className="p-6 max-w-xl">
      <h1 className="text-2xl font-bold mb-4">
        {id ? "Edit Product" : "Add Product"}
      </h1>

      {Object.keys(product).map((key) => (
        <input
          key={key}
          placeholder={key}
          value={product[key]}
          onChange={(e) =>
            setProduct({ ...product, [key]: e.target.value })
          }
          className="w-full p-2 border mb-3 rounded"
        />
      ))}

      <button className="bg-green-600 text-white px-4 py-2 rounded">
        Save
      </button>
    </form>
  );
};

export default AdminProductForm;
