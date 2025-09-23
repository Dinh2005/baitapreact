import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart } from "./redux/cartSlice";

function Cart() {
  const cart = useSelector((state) => state.cart); // lấy giỏ hàng từ Redux
  const dispatch = useDispatch();

  return (
    <div>
      <h2>Giỏ hàng</h2>
      {cart.length === 0 ? (
        <p>Giỏ hàng trống</p>
      ) : (
        cart.map((item) => (
          <div key={item.id} style={{ marginBottom: "10px" }}>
            {item.name} - ${item.price}
            <button
              style={{ marginLeft: "10px" }}
              onClick={() => dispatch(removeFromCart(item.id))}
            >
              Xóa
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Cart;
