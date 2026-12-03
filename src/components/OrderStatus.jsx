
function OrderStatus({ order }) {
  const statuses = {
    processing: {
      label: "Processing",
      color: "bg-yellow-100 text-yellow-800",
      message: "Your order is being prepared.",
    },
    shipped: {
      label: "Shipped",
      color: "bg-blue-100 text-blue-800",
      message: "Your order is on its way.",
    },
    delivered: {
      label: "Delivered",
      color: "bg-green-100 text-green-800",
      message: "Your order has arrived!",
    },
  };

  const currentStatus = statuses[order.status];

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <p className="mb-3 text-sm font-medium text-gray-500">
          Order Status
        </p>

        <span
          className={`inline-block rounded-full px-3 py-1 text-sm font-semibold ${currentStatus.color}`}
        >
          {currentStatus.label}
        </span>

        <p className="mt-3 text-sm text-gray-600">
          {currentStatus.message}
        </p>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <p className="mb-3 text-sm font-medium text-gray-500">
          Order Number
        </p>

        <h3 className="text-2xl font-bold text-blue-950">
          #{order.id}
        </h3>

        <p className="mt-2 text-sm text-gray-500">
          Your order reference
        </p>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <p className="mb-3 text-sm font-medium text-gray-500">
          Last Updated
        </p>

        <h3 className="text-lg font-bold text-blue-950">
          {new Date(order.updatedAt).toLocaleTimeString()}
        </h3>

        <p className="mt-2 text-sm text-gray-500">
          Latest order activity
        </p>
      </div>
    </section>
  );
}

export default OrderStatus;
