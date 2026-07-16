import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SearchBar() {
    const [keyword, setKeyword] = useState("");
    const navigate = useNavigate();

    const submitHandler = (e) => {
        e.preventDefault();

        if (keyword.trim()) {
            navigate(`/?keyword=${keyword}`);
        } else {
            navigate("/");
        }
    };

    return (
        <form className="search-container" onSubmit={submitHandler}>
            <input
                type="text"
                placeholder="Search T-Shirts, Shoes, Jeans..."
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
            />

            <button type="submit">Search</button>
        </form>
    );
}

export default SearchBar;