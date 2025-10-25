import { useSearchParams, Link } from "react-router-dom";

export default function Success() {
  const [searchParams] = useSearchParams();

  const name = searchParams.get("name");
  const amount = searchParams.get("amount");
  const currency = searchParams.get("currency");
  const productId = searchParams.get("productId");

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="bg-white rounded-2xl shadow-lg max-w-md w-full">
        {/* Header */}
        <div className="bg-green-500 text-white p-6 rounded-t-2xl text-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-16 w-16 mx-auto mb-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
          <h1 className="text-3xl font-bold">¡Pago Exitoso!</h1>
          <p className="mt-2">Gracias por tu compra.</p>
        </div>

        {/* Payment Details */}
        <div className="p-8 space-y-4">
          <h2 className="text-xl font-semibold text-gray-800 border-b pb-2">
            Detalles del pago
          </h2>
          <div className="space-y-3 text-gray-700">
            <p>
              <strong>Producto:</strong> {name}
            </p>
            <p>
              <strong>ID Producto:</strong> {productId}
            </p>
            <p>
              <strong>Monto:</strong>{" "}
              {new Intl.NumberFormat("es-CO", {
                style: "currency",
                currency: currency,
              }).format(amount)}{" "}
              {currency.toUpperCase()}
            </p>
            <p className="flex items-center">
              <strong>Estado:</strong>
              <span className="ml-2 bg-green-100 text-green-800 text-sm font-semibold px-2.5 py-0.5 rounded-full">
                Pagado correctamente
              </span>
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 p-6 rounded-b-2xl text-center">
          <Link
            to="/"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-xl font-semibold transition-colors duration-300"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}
