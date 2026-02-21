import { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  clearCart,
  removeFromCart,
  increaseCount,
  decreaseCount,
} from "../store/cartSlice";
import ProductImage from "./ProductImage";

export default function Cart() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const [message, setMessage] = useState("");

  const { totalItems, totalPrice } = useMemo(() => {
    const totalItems = items.reduce((sum, p) => sum + p.count, 0);
    const totalPrice = items.reduce((sum, p) => sum + p.price * p.count, 0);
    return { totalItems, totalPrice };
  }, [items]);

  const handleCheckout = () => {
    dispatch(clearCart());
    setMessage("✅ Checkout complete! Your cart has been cleared.");
    setTimeout(() => setMessage(""), 3000);
  };

  return (
    <div style={{ padding: 16 }}>
      <h2>Shopping Cart</h2>

      {message && <p>{message}</p>}

      <p><b>Total products:</b> {totalItems}</p>
      <p><b>Total price:</b> ${totalPrice.toFixed(2)}</p>

      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <div style={{ display: "grid", gap: 12 }}>
            {items.map((p) => (
              <div
                key={p.id}
                style={{
                  border: "1px solid #ddd",
                  borderRadius: 8,
                  padding: 12,
                  display: "flex",
                  gap: 12,
                  alignItems: "center",
                }}
              >
                <ProductImage
                  src={p.image}
                  alt={p.title}
                  style={{ width: 80, height: 80, objectFit: "contain" }}
                />

                <div style={{ flex: 1 }}>
                  <h4 style={{ margin: 0 }}>{p.title}</h4>

                  {/* Quantity Controls */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      marginTop: 8,
                    }}
                  >
                    <b>Count:</b>

                    <button onClick={() => dispatch(decreaseCount(p.id))}>
                      -
                    </button>

                    <span>{p.count}</span>

                    <button onClick={() => dispatch(increaseCount(p.id))}>
                      +
                    </button>
                  </div>

                  <p style={{ marginTop: 8 }}>
                    <b>Price:</b> ${p.price}
                  </p>
                </div>

                <button onClick={() => dispatch(removeFromCart(p.id))}>
                  Remove
                </button>
              </div>
            ))}
          </div>

          <button onClick={handleCheckout} style={{ marginTop: 16 }}>
            Checkout
          </button>
        </>
      )}
    </div>
  );
}