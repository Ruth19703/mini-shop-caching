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
    <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold text-gray-900">Order Status</h2>

        <span className={`rounded-full px-3 py-1 text-sm font-semibold ${currentStatus.color}`}>
          {currentStatus.label}
        </span>
      </div>

      <p className="text-gray-600">{currentStatus.message}</p>

      <p className="mt-3 text-sm text-gray-500">
        Order number: #{order.id}
      </p>

      <p className="mt-2 text-sm text-gray-500">
        Last updated: {new Date(order.updatedAt).toLocaleTimeString()}
      </p>
    </section>
  );
}

export default OrderStatus;