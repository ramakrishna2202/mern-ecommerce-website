import "./App.css";
import Register from "./components/Register";
import Login from "./components/Login";
import ProductList from "./components/ProductList";
import OrderHistory from "./components/OrderHistory";

function App() {
  return (
    <div>
      <h1>My Ecommerce Store</h1>

      <Register />

      <Login />

      <ProductList />

      <OrderHistory />
    </div>
  );
}

export default App;