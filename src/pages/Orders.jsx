
import { useNavigate } from "react-router-dom";
import { useOrderStatus } from "../hooks/useOrderStatus";
import Navbar from "../components/Navbar";
import OrderStatus from "../components/OrderStatus";

function Orders() {
  const navigate = useNavigate();

  const {
    order,
    isFetching,
    advanceOrder,
  } = useOrderStatus();

  const steps = ["processing", "shipped", "delivered"];
  const currentStep = steps.indexOf(order.status);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="mx-auto max-w-5xl px-6 py-10">
        <button
          onClick={() => navigate("/")}
          className="mb-8 font-semibold text-blue-900 hover:text-blue-600"
        >
          ← Continue Shopping
        </button>

        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-blue-600">
            Your Orders
          </p>

          <h1 className="text-3xl font-bold text-blue-950">
            Track Your Order
          </h1>

          <p className="mt-2 text-gray-600">
            Stay updated on the progress of your delivery.
          </p>
        </div>

        <OrderStatus order={order} />

        <section className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="mb-8 text-xl font-bold text-gray-900">
            Delivery Progress
          </h2>

          <div className="space-y-7">
            {steps.map((step, index) => (
              <div key={step} className="flex items-center gap-4">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full font-bold ${
                    index <= currentStep
                      ? "bg-blue-900 text-white"
                      : "bg-gray-200 text-gray-500"
                  }`}
                >
                  {index < currentStep ? "✓" : index + 1}
                </div>

                <div>
                  <h3 className="font-semibold capitalize text-gray-800">
                    {step}
                  </h3>

                  <p className="text-sm text-gray-500">
                    {index === 0 && "Your order is being prepared."}
                    {index === 1 && "Your package is on its way."}
                    {index === 2 && "Your package has been delivered."}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={advanceOrder}
            disabled={order.status === "delivered"}
            className="mt-8 rounded-lg bg-blue-900 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {order.status === "delivered"
              ? "Order Delivered"
              : "Simulate Next Status"}
          </button>

          <p className="mt-3 text-sm text-gray-500">
            {isFetching
              ? "Updating delivery information..."
              : "Your delivery information is up to date."}
          </p>
        </section>
      </main>
    </div>
  );
}

export default Orders;
