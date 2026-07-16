import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer
            style={{
                background: "#111",
                color: "#fff",
                padding: "40px 20px",
                marginTop: "50px",
            }}
        >
            <div
                style={{
                    maxWidth: "1200px",
                    margin: "0 auto",
                    display: "flex",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: "30px",
                }}
            >
                <div>
                    <h2>OneCart Fashion</h2>
                    <p>
                        Trendy Fashion for Men & Women.
                    </p>
                </div>

                <div>
                    <h3>Quick Links</h3>

                    <p>
                        <Link
                            to="/"
                            style={{ color: "#fff" }}
                        >
                            Home
                        </Link>
                    </p>

                    <p>
                        <Link
                            to="/cart"
                            style={{ color: "#fff" }}
                        >
                            Cart
                        </Link>
                    </p>

                    <p>
                        <Link
                            to="/wishlist"
                            style={{ color: "#fff" }}
                        >
                            Wishlist
                        </Link>
                    </p>

                    <p>
                        <Link
                            to="/profile"
                            style={{ color: "#fff" }}
                        >
                            Profile
                        </Link>
                    </p>
                </div>

                <div>
                    <h3>Contact</h3>

                    <p>Email: support@onecart.com</p>
                    <p>Phone: +91 9876543210</p>
                    <p>India</p>
                </div>
            </div>

            <hr style={{ margin: "30px 0" }} />

            <p
                style={{
                    textAlign: "center",
                }}
            >
                © 2026 OneCart Fashion. All Rights Reserved.
            </p>
        </footer>
    );
}

export default Footer;