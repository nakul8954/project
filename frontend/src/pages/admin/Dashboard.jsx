import { Link } from "react-router-dom";
import Layout from "../../components/layout/Layout";

function Dashboard() {
    return (
        <Layout>
            <div className="dashboard">
                <h1>Admin Dashboard</h1>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
                        gap: "20px",
                        marginTop: "30px",
                    }}
                >
                    <div
                        style={{
                            border: "1px solid #ddd",
                            borderRadius: "10px",
                            padding: "20px",
                            textAlign: "center",
                        }}
                    >
                        <h2>Products</h2>
                        <Link to="/admin/products">
                            <button>Manage Products</button>
                        </Link>
                    </div>

                    <div
                        style={{
                            border: "1px solid #ddd",
                            borderRadius: "10px",
                            padding: "20px",
                            textAlign: "center",
                        }}
                    >
                        <h2>Categories</h2>
                        <Link to="/admin/categories">
                            <button>Manage Categories</button>
                        </Link>
                    </div>

                    <div
                        style={{
                            border: "1px solid #ddd",
                            borderRadius: "10px",
                            padding: "20px",
                            textAlign: "center",
                        }}
                    >
                        <h2>Orders</h2>
                        <Link to="/admin/orders">
                            <button>Manage Orders</button>
                        </Link>
                    </div>

                    <div
                        style={{
                            border: "1px solid #ddd",
                            borderRadius: "10px",
                            padding: "20px",
                            textAlign: "center",
                        }}
                    >
                        <h2>Users</h2>
                        <Link to="/admin/users">
                            <button>Manage Users</button>
                        </Link>
                    </div>
                </div>
            </div>
        </Layout>
    );
}

export default Dashboard;