import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: [], // ban đầu giỏ hàng rỗng
  reducers: {
    addToCart: (state, action) => {
      state.push(action.payload); // thêm sản phẩm
    },
    removeFromCart: (state, action) => {
      return state.filter(item => item.id !== action.payload); // xóa theo id
    },
  },
});

export const { addToCart, removeFromCart } = cartSlice.actions;
export default cartSlice.reducer;
