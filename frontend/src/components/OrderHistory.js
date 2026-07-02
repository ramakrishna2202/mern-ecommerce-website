import React, { useEffect, useState } from "react";
import axios from "axios";

function OrderHistory() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios.get("https://mern-ecommerce-website-2mdk.onrender.com/api/orders")
      .then((response) => {
        setOrders(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Order History</h2>

      {orders.length === 0 ? (
        <p>No Orders Found</p>
      ) : (
        orders.map((order) => (
          <div
            key={order._id}
            style={{
              border: "1px solid gray",
              padding: "10px",
              marginBottom: "10px"
            }}
          >
            <h4>
              Total Amount: ₹{order.totalAmount}
            </h4>

            <p>
              Order Date:
              {" "}
              {new Date(order.createdAt).toLocaleString()}
            </p>

            <h5>Products:</h5>

            {order.products.map((product, index) => (
              <div key={index}>
                {product.name} - ₹{product.price}
              </div>
            ))}
          </div>
        ))
      )}
    </div>
  );
}

export default OrderHistory;
