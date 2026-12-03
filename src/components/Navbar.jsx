function Navbar() {
  return (
    <nav className="border-b border-gray-200 bg-white px-6 py-4 shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <h1 className="text-2xl font-bold text-blue-900">
          Mini<span className="text-blue-500">Shop</span>
        </h1>

        <div className="flex items-center gap-6">
          <a
            href="/"
            className="font-medium text-gray-700 transition hover:text-blue-600"
          >
            Products
          </a>

          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
            Caching Demo
          </span>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;