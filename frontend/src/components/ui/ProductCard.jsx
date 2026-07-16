import { Link } from "react-router-dom";

function ProductCard({ product }) {
    return (
        <div className="group overflow-hidden rounded-2xl bg-white shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl">
            <Link to={`/product/${product._id}`}>
                <div className="h-80 overflow-hidden">
                    <img
                        src={product.images?.[0]?.url}
                        alt={product.name}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                    />
                </div>
            </Link>

            <div className="p-5">
                <p className="mb-1 text-sm text-gray-500">
                    {product.brand}
                </p>

                <Link to={`/product/${product._id}`}>
                    <h3 className="line-clamp-2 text-lg font-semibold hover:text-gray-700">
                        {product.name}
                    </h3>
                </Link>

                <div className="mt-3 flex items-center justify-between">
                    <span className="text-xl font-bold">
                        ₹{product.price}
                    </span>

                    <span className="rounded-full bg-gray-100 px-3 py-1 text-xs">
                        {product.category}
                    </span>
                </div>

                <button className="mt-5 w-full rounded-lg bg-black py-3 font-medium text-white transition hover:bg-gray-800">
                    Add To Cart
                </button>
            </div>
        </div>
    );
}

export default ProductCard;