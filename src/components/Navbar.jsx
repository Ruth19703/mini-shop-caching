
import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartShopping } from "@fortawesome/free-solid-svg-icons";

function Navbar() {
  const linkStyle = ({ isActive }) =>
    `font-medium transition ${
      isActive
        ? "text-blue-700"
        : "text-gray-700 hover:text-blue-600"
    }`;

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white px-6 py-4 shadow-sm">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
        <NavLink to="/" className="flex items-center gap-3 text-2xl font-bold text-blue-900">
          <FontAwesomeIcon
            icon={faCartShopping}
            className="text-blue-600"
          />
          <span>
            Mini<span className="text-blue-500">Shop</span>
          </span>
        </NavLink>

        <div className="flex flex-wrap items-center gap-6">
          <NavLink to="/" end className={linkStyle}>
            Products
          </NavLink>

          <NavLink to="/favorites" className={linkStyle}>
            Favourites
          </NavLink>

          <NavLink to="/orders" className={linkStyle}>
            My Orders
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
