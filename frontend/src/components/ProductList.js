import React, { useEffect, useState } from "react";
import axios from "axios";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    axios.get("https://mern-ecommerce-website-2mdk.onrender.com/api/products")
      .then((response) => {
        setProducts(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  const addToCart = (product) => {
    const updatedCart = [...cart, product];
    setCart(updatedCart);
    setCartCount(updatedCart.length);
  };

  const removeFromCart = (indexToRemove) => {
    const updatedCart = cart.filter(
      (_, index) => index !== indexToRemove
    );

    setCart(updatedCart);
    setCartCount(updatedCart.length);
  };

  const totalAmount = cart.reduce(
    (total, item) => total + item.price,
    0
  );

  const checkout = async () => {
  if (cart.length === 0) {
    alert("Your cart is empty");
    return;
  }

  try {
    await axios.post(
      "https://mern-ecommerce-website-2mdk.onrender.com/api/orders",
      {
        products: cart,
        totalAmount: totalAmount
      }
    );

    alert(
      `Order Placed Successfully!\nTotal Amount: ₹${totalAmount}`
    );

    setCart([]);
    setCartCount(0);
  } catch (error) {
    console.log(error);
    alert("Failed to Place Order");
  }
};

  return (
    <>
      <h2 style={{ textAlign: "center" }}>
        Cart Items: {cartCount}
      </h2>

      <div style={{ padding: "20px" }}>
        <h3>Cart</h3>

        {cart.length === 0 ? (
          <p>Cart is Empty</p>
        ) : (
          <>
            {cart.map((item, index) => (
              <div
                key={index}
                style={{ marginBottom: "10px" }}
              >
                {item.name} - ₹{item.price}

                <button
                  onClick={() => removeFromCart(index)}
                  style={{ marginLeft: "10px" }}
                >
                  Remove
                </button>
              </div>
            ))}

            <hr />

            <h3>
              Total Amount: ₹{totalAmount}
            </h3>

            <button onClick={checkout}>
              Checkout
            </button>
          </>
        )}
      </div>

      <div className="products-container">
        {products.map((product) => (
          <div
            className="product-card"
            key={product._id}
          >
            <h3>{product.name}</h3>

            <p>
              Price: ₹{product.price}
            </p>

            <p>
              {product.description}
            </p>

            <button
              onClick={() => addToCart(product)}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </>
  );
}

export default ProductList;
