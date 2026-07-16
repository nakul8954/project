import { useNavigate } from "react-router-dom";

function Categories() {
    const navigate = useNavigate();

    const categories = [
        "T-Shirts",
        "Shirts",
        "Jeans",
        "Hoodies",
        "Jackets",
        "Sneakers",
        "Shoes",
        "Bags",
        "Watches",
        "Accessories",
    ];

    const handleCategory = (category) => {
        navigate(`/?category=${category}`);
    };

    return (
        <section className="categories">
            <h2>Shop By Category</h2>

            <div className="category-grid">
                {categories.map((category) => (
                    <div
                        key={category}
                        className="category-card"
                        onClick={() => handleCategory(category)}
                    >
                        {category}
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Categories;