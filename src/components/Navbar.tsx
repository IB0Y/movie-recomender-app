import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="w-full border-b border-gray-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-xl font-bold text-gray-900">
          🎬 MovieApp
        </Link>

        <Link to="/" className="hover:text-indigo-300">Home</Link>
        {user && <Link to="/favorites" className="hover:text-indigo-300">Favorites</Link>}

        {/* Right side */}
        <div className="flex items-center gap-4">
          {user ? (
            <>
              <span className="text-sm text-gray-600">
                Hi, {user.email}
              </span>
              <button
                onClick={logout}
                className="px-4 py-2 rounded-lg bg-gray-900 text-white hover:bg-gray-800 transition text-sm font-medium"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-2 rounded-lg text-gray-700 hover:text-gray-900 text-sm font-medium"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="px-4 py-2 rounded-lg bg-gray-900 text-white hover:bg-gray-800 transition text-sm font-medium"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
