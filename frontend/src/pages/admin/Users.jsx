import { useState } from "react";
import Layout from "../../components/layout/Layout";

function Orders() {
    const [orders] = useState([]);

    return (
        <Layout>
            <div className="orders-page">
                <h1>Manage Orders</h1>

                {orders.length === 0 ? (
                    <h2>No Orders Found</h2>
                ) : (
                    <table border="1" cellPadding="10" width="100%">
                        <thead>
                            <tr>
                                <th>Order ID</th>
                                <th>Customer</th>
                                <th>Total</th>
                                <th>Status</th>
                                <th>Payment</th>
                            </tr>
                        </thead>

                        <tbody>
                            {orders.map((order) => (
                                <tr key={order._id}>
                                    <td>{order._id}</td>
                                    <td>{order.user.name}</td>
                                    <td>₹{order.totalPrice}</td>
                                    <td>{order.orderStatus}</td>
                                    <td>{order.paymentStatus}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </Layout>
    );
}

export default Orders;