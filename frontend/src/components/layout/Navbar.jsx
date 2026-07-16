import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <header className="sticky top-0 z-50 bg-white shadow-md">
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
                <Link
                    to="/"
                    className="text-3xl font-extrabold tracking-wide text-black"
                >
                    OneCart
                </Link>

                <div className="hidden w-96 md:block">
                    <input
                        type="text"
                        placeholder="Search products..."
                        className="w-full rounded-full border border-gray-300 px-5 py-2 outline-none focus:border-black"
                    />
                </div>

                <div className="flex items-center gap-6 text-sm font-medium">
                    <Link
                        to="/"
                        className="hover:text-gray-500"
                    >
                        Home
                    </Link>

                    <Link
                        to="/products"
                        className="hover:text-gray-500"
                    >
                        Products
                    </Link>

                    <Link
                        to="/wishlist"
                        className="hover:text-gray-500"
                    >
                        Wishlist
                    </Link>

                    <Link
                        to="/cart"
                        className="hover:text-gray-500"
                    >
                        Cart
                    </Link>

                    {user && (
                        <Link
                            to="/profile"
                            className="hover:text-gray-500"
                        >
                            Profile
                        </Link>
                    )}

                    {user?.role === "admin" && (
                        <Link
                            to="/admin"
                            className="hover:text-gray-500"
                        >
                            Admin
                        </Link>
                    )}

                    {!user ? (
                        <>
                            <Link
                                to="/login"
                                className="rounded-lg bg-black px-4 py-2 text-white transition hover:bg-gray-800"
                            >
                                Login
                            </Link>

                            <Link
                                to="/register"
                                className="rounded-lg border border-black px-4 py-2 transition hover:bg-black hover:text-white"
                            >
                                Register
                            </Link>
                        </>
                    ) : (
                        <button
                            onClick={handleLogout}
                            className="rounded-lg bg-red-600 px-4 py-2 text-white transition hover:bg-red-700"
                        >
                            Logout
                        </button>
                    )}
                </div>
            </nav>
        </header>
    );
}

export default Navbar;