import { useEffect, useState } from "react";
import axios from "axios";


export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get("http://localhost:4000/api/products");
      
        setProducts(response.data.products);
      } catch (error) {
        console.error("Error al cargar los productos:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);


  const handleSubmit = async (product) => {
    try {
      const res = await axios.post("http://localhost:4000/api/payment/create-checkout-session", {
        productId: product.id,
        name: product.name,
        amount: product.price.current,
        currency: product.price.currency,
      });

      window.location.href = res.data.url;
    } catch (err) {
      console.error(err);
      alert("Error al crear la sesión de pago");
    }
  };

  if (loading) return <p className="text-center mt-10">Cargando productos...</p>;

  return (
    <>
      <h1 className="text-center p-5 text-blue underline decoration-wavy decoration-blue-200">Qatu tech</h1>
        <div className="grid md:grid-cols-4 gap-6 p-16">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-200"
            >
              {/* Header */}
              <div className="bg-blue-900 text-white p-3 font-semibold text-center">
                {product.name}
              </div>

              {/* Imagen */}
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-60 object-cover"
                />
                <span className="absolute top-2 left-2 bg-green-500 text-white text-sm font-bold px-2 py-1 rounded">
                  {product.discount}%
                </span>
              </div>

              {/* Info */}
              <div className="p-4 space-y-2">
                <p className="text-gray-500 line-through">
                  Precio Web: $
                  {product.price.original.toLocaleString("es-CO")}
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  ${product.price.current.toLocaleString("es-CO")}
                </p>
                <p className="text-sm text-gray-500">{product.price.label}</p>

                <p
                  className={`text-sm font-semibold ${
                    product.availability.units > 5
                      ? "text-green-600"
                      : "text-yellow-600"
                  }`}
                >
                  +{product.availability.units} unidades {product.availability.status}
                </p>

                {/* Rating */}
                <div className="flex items-center">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span
                      key={i}
                      className={`text-yellow-500 text-lg ${
                        i + 1 > product.rating.value ? "opacity-40" : ""
                      }`}
                    >
                      ★
                    </span>
                  ))}
                  <span className="ml-2 text-gray-600 text-sm">
                    {product.rating.value} ({product.rating.reviews_count} reseñas)
                  </span>
                </div>

                {/* Botones */}
                <div className="flex items-center gap-3 mt-3">
                  {product.actions.favorite && (
                    <button className="border-2 border-blue-500 p-2 rounded-xl bg-white hover:bg-blue-300">
                      💙
                    </button>
                  )}
                  {product.actions.buy_now && (
                    <button
                      onClick={() => handleSubmit(product)}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl font-semibold"
                    >
                      COMPRAR AHORA
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
    </>

  );
}
