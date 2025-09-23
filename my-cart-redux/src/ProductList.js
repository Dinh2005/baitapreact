import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "./redux/cartSlice";

const products = [
  { id: 1, name: "iPhone 15", price: 2000 },
  { id: 2, name: "MacBook Pro", price: 3000 },
  { id: 3, name: "AirPods", price: 200 },
];

function ProductList() {
  const dispatch = useDispatch();

  return (
    <div>
      <h2>Danh sách sản phẩm</h2>
      {products.map((p) => (
        <div key={p.id} style={{ marginBottom: "10px" }}>
          {p.name} - ${p.price}
          <button
            style={{ marginLeft: "10px" }}
            onClick={() => dispatch(addToCart(p))}
          >
            Thêm vào giỏ
          </button>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
