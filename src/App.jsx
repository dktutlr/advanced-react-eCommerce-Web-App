import { useState } from "react";
import { useSelector } from "react-redux";
import Home from "./components/Home";
import Cart from "./components/Cart";

export default function App() {
  const [page, setPage] = useState("home");
  const items = useSelector((state) => state.cart.items);

  const badge = items.reduce((sum, p) => sum + (p.count || 1), 0);

  return (
    <div>
      <nav
        style={{
          display: "flex",
          gap: 12,
          padding: 12,
          borderBottom: "1px solid #ddd",
        }}
      >
        <button onClick={() => setPage("home")}>Home</button>
        <button onClick={() => setPage("cart")}>Cart ({badge})</button>
      </nav>

      {page === "home" ? <Home /> : <Cart />}
    </div>
  );
}