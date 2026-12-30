import { useEffect, useState } from "react";
import api from "../config/AxiosConfig";
import { AiOutlineLoading } from "react-icons/ai";
import { VscErrorCompact } from "react-icons/vsc";
import { TfiFaceSad } from "react-icons/tfi";
import { FiEdit } from "react-icons/fi";
import { IoTrash } from "react-icons/io5";
import ProductEditModal from "../Components/products/ProductEditModal";


const Products = () => {
  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

    const [isProductEditModalOpen, setIsProductEditModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);


  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await api.get("/products");

      setProducts(res.data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <>
      {loading ? (
        <div className="w-full h-[90vh] flex justify-center items-center">
          <div className="text-6xl">
            <AiOutlineLoading className="animate-spin text-green-500" />
          </div>
        </div>
      ) : error ? (
        <div className="w-full h-[90vh] flex justify-center items-center">
          <div className="flex flex-col gap-4 items-center justify-center">
            <VscErrorCompact className=" text-red-500 text-6xl" />
            {error}
          </div>
        </div>
      ) : products.length >= 0 ? (
        <div className="w-full h-[90vh] grid grid-cols-3 gap-3 h-full">
          {products.map((item, idx) => (
            <div
              key={idx}
              className="relative bg-white w-100 rounded-xl shadow-lg overflow-hidden 
                hover:shadow-2xl transition duration-300"
            >
              <div className="p-3 h-full" onClick={() => navigate(`/productDetails/${item.id}`)}>
                <div>
                  <img src={item.image} className="w-full h-52 object-contain"  />
                </div>

              
             

              
              
              <div className="p-4">
                <h2 className="text-lg font-bold text-gray-800" title="item.title">
                  {item.title.length>50?item.title.slice(0,50)+"....":item.title}
                </h2>
                <p className="text-sm text-gray-500 mb-1">{item.description}</p>
                
              </div>
               <div class="flex items-center gap-1 mt-2">
                <span class="text-yellow-500">{item.rate}</span>
                <span class="text-sm text-gray-500">{item.count}</span>
            </div>
              <div className="flex items-center gap-2 mt-3">
                <span className="text-xl italic font-bold text-gray-900">
                  Rs.{item.price*100}
                </span>
                <div>
                    <div className="flex gap-3 absolute top-0 right-0">
                  <div
                    className="border p-1.5 rounded-full hover:bg-green-300"
                    onClick={() => {
                      setIsProductEditModalOpen(true);
                      setSelectedProduct(item);
                    }}
                  >
                    <FiEdit />
                  </div>
                  <div className="border p-1.5 rounded-full hover:bg-red-300">
                    <IoTrash />
                  </div>
                </div>
                </div>
                <button className="w-full bottom-0 bg-black text-white py-2 rounded-lg mt-4 hover:bg-gray-800 ">
                  Add to Cart
                </button>
              </div>
            </div>
             </div>

          ))}
        </div>
      ) : (
        <div className="w-full h-[90vh] flex justify-center items-center">
          <div className="flex flex-col gap-4 items-center justify-center">
            <TfiFaceSad className=" text-red-500 text-6xl" />
            {"No item Found"}
          </div>
        </div>
      )}
        {isProductEditModalOpen && (
        <ProductEditModal
          isOpen={isProductEditModalOpen}
          onClose={() => setIsProductEditModalOpen(false)}
          product={selectedProduct}
        />
      )}
    </>
  );
};

export default Products;
